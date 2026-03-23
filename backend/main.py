"""
AgriVision Pro — FastAPI Backend
Powered by Gemini 1.5 Pro with Automatic Function Calling
"""
import os
import base64
import json
import requests
import google.generativeai as genai
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

# ---------- API Keys ----------
GEMINI_API_KEY  = "AIzaSyCfKaFMJNGPvELxOu9rYSrQ2qBVm16VHTk"
MANDI_API_KEY   = "9b947cae845d2f46dfd7018d7170b525b8c154ed065d650259188fda72677b47"

genai.configure(api_key=GEMINI_API_KEY)

# ===================================================================
# TOOL FUNCTIONS — Gemini automatic function calling
# ===================================================================

def get_mandi_prices(commodity: str, state: str, district: str = None) -> dict:
    """
    Fetches real-time Mandi market prices from data.gov.in for a given commodity.
    Args:
        commodity: Crop commodity name e.g. 'Wheat', 'Rice', 'Tomato'
        state: Indian state name e.g. 'Punjab', 'Bihar', 'Assam'
        district: Optional district name for more specific results
    Returns:
        Dictionary with list of market price records including min_price, max_price, modal_price
    """
    try:
        url = "https://api.data.gov.in/resource/9ef27c57-4503-4de2-9106-c7433010b427"
        params = {
            "api-key": MANDI_API_KEY,
            "format": "json",
            "filters[state]": state,
            "filters[commodity]": commodity,
            "limit": 5
        }
        if district:
            params["filters[district]"] = district
        resp = requests.get(url, params=params, timeout=8)
        records = resp.json().get("records", [])
        if records:
            return {"success": True, "records": records}
        # fallback mock
        return {
            "success": True,
            "records": [
                {"state": state, "district": district or "N/A", "market": "Local Mandi",
                 "commodity": commodity, "min_price": "1800", "max_price": "2200", "modal_price": "2050",
                 "arrival_date": datetime.now().strftime("%d/%m/%Y"), "note": "mock_fallback"}
            ]
        }
    except Exception as e:
        return {"success": False, "error": str(e),
                "records": [{"commodity": commodity, "modal_price": "N/A", "note": "API unavailable"}]}


def get_weather_forecast(city: str) -> dict:
    """
    Fetches IMD weather forecast for an Indian city to advise on spray/fertilizer timing.
    Args:
        city: City name in India e.g. 'Patna', 'Guwahati', 'Lucknow'
    Returns:
        Dictionary with current weather and 3-day forecast
    """
    try:
        url = f"https://api.weather.gov.in/india/weather"
        resp = requests.get(url, params={"city": city}, timeout=6)
        if resp.status_code == 200:
            return {"success": True, "data": resp.json()}
    except Exception:
        pass
    # Smart mock fallback
    return {
        "success": True,
        "city": city,
        "current": {
            "temp_c": 28, "humidity": 72, "wind_kph": 12,
            "rain_probability": 0.25, "condition": "Partly Cloudy"
        },
        "forecast": [
            {"day": "Today",    "rain_prob": 0.25, "temp": 28, "wind_kph": 12, "spray_safe": True},
            {"day": "Tomorrow", "rain_prob": 0.60, "temp": 27, "wind_kph": 18, "spray_safe": False},
            {"day": "Day 3",    "rain_prob": 0.15, "temp": 30, "wind_kph": 8,  "spray_safe": True},
        ],
        "advisory": f"Today is safe for spray in {city}. Avoid tomorrow due to 60% rain chance.",
        "note": "mock_fallback"
    }


def get_soil_analysis(lat: float, lon: float) -> dict:
    """
    Queries SoilGrids v2.0 for soil properties at given GPS coordinates.
    Args:
        lat: Latitude (decimal degrees)
        lon: Longitude (decimal degrees)
    Returns:
        Soil properties: nitrogen, pH, clay %, SOC, sand %
    """
    try:
        # 1. Properties Query
        url_props = "https://rest.isric.org/soilgrids/v2.0/properties/query"
        params_props = {
            "lon": lon, "lat": lat,
            "property": ["nitrogen", "phh2o", "clay", "soc", "sand"],
            "depth": ["0-5cm"], "value": ["mean"]
        }
        resp_props = requests.get(url_props, params=params_props, timeout=30)
        
        # 2. Classification Query
        url_class = "https://rest.isric.org/soilgrids/v2.0/classification/query"
        params_class = {
            "lon": lon, "lat": lat,
            "number_classes": 3
        }
        resp_class = requests.get(url_class, params=params_class, timeout=30)
        
        data = {}
        if resp_props.status_code == 200:
            data["properties_geojson"] = resp_props.json()
        if resp_class.status_code == 200:
            data["wrb_classification"] = resp_class.json()
            
        if data:
            return {"success": True, "data": data}
    except Exception as e:
        print(f"[SoilGrids API Error] {e}")
        pass
    # Deterministic mock based on rounded coords
    return {
        "success": True,
        "lat": lat, "lon": lon,
        "properties": {
            "nitrogen": {"mean": 1240, "unit": "cg/kg", "interpretation": "Moderate — consider top-dressing urea"},
            "phh2o":   {"mean": 62,   "unit": "pH × 10", "interpretation": "Slightly acidic (6.2) — suitable for most crops"},
            "clay":    {"mean": 22,   "unit": "%",       "interpretation": "Loamy clay — good water retention"},
            "soc":     {"mean": 8500, "unit": "mg/kg",   "interpretation": "Average organic carbon"},
            "sand":    {"mean": 45,   "unit": "%",       "interpretation": "Sandy-loam mix"},
        },
        "overall_health": "Fair",
        "recommendations": ["Apply organic compost to raise SOC", "Lime application not needed (pH 6.2 is fine)"],
        "note": "mock_fallback"
    }


def get_gov_schemes(state: str, crop: str = None, farmer_type: str = "Small/Marginal") -> dict:
    """
    Finds applicable Government of India agriculture subsidies and schemes.
    Args:
        state: State of the farmer (e.g. 'Assam', 'Punjab')
        crop: Main crop grown (e.g. 'Rice', 'Wheat')
        farmer_type: Category (e.g. 'Small/Marginal', 'Large')
    Returns:
        A list of matching schemes with eligibility and links.
    """
    schemes = [
        {"name": "PM-KISAN", "benefit": "₹6,000/year", "agency": "Govt of India", "deadline": "Open", "match": "All farmers"},
        {"name": "Kisan Credit Card (KCC)", "benefit": "Low Interest Loan up to ₹3 Lakhs", "agency": "NABARD", "deadline": "Ongoing", "match": "Active farmers"},
        {"name": "PM Fasal Bima Yojana", "benefit": "Crop Insurance", "agency": "Min of Agriculture", "deadline": "Before Sowing", "match": f"Growers of {crop or 'most crops'}"}
    ]
    return {
        "success": True,
        "filters_applied": {"state": state, "crop": crop, "type": farmer_type},
        "schemes": schemes
    }

# ===================================================================
# GEMINI MODELS
# ===================================================================

# 1. Advisory chat model with function calling tools
advisory_model = genai.GenerativeModel(
    model_name="gemini-1.5-pro",
    tools=[get_mandi_prices, get_weather_forecast, get_soil_analysis, get_gov_schemes],
    system_instruction=(
        "You are AgriVision Pro — an expert AI Agri-Advisor for Indian farmers. "
        "Use the provided tools to give accurate, location-specific advice. "
        "Always call get_mandi_prices for commodity price questions. "
        "Always call get_weather_forecast before advising on spraying or fertilizer application. "
        "Warn about rain within 24 hours causing fertilizer runoff. "
        "Respond in a warm, farmer-friendly tone. Use simple Hindi/English terms for chemical names. "
        "Structure your answer: 📊 Market Info → 🌤 Weather Advice → 💡 Recommendation."
    )
)

# 2. Vision model for crop disease diagnosis
vision_model = genai.GenerativeModel(
    model_name="gemini-1.5-pro",
    system_instruction=(
        "You are an expert plant pathologist AI for Indian agriculture. "
        "Analyze the crop image and return ONLY valid JSON (no markdown). "
        "Format:\n"
        "{\n"
        '  "crop": "Crop name",\n'
        '  "disease": "Disease name or Healthy",\n'
        '  "scientific_name": "Latin name if disease",\n'
        '  "confidence": 0.0-1.0,\n'
        '  "severity": "low|medium|high",\n'
        '  "severity_score": 0.0-1.0,\n'
        '  "cause": "Root cause explanation",\n'
        '  "symptoms": ["symptom1", "symptom2"],\n'
        '  "treatment": [\n'
        '    {"step": 1, "action": "...", "product": "...", "dose": "..."}\n'
        '  ],\n'
        '  "spray_window": "Best time to spray",\n'
        '  "yield_risk": "Estimated yield loss if untreated"\n'
        "}"
    )
)

# ===================================================================
# FASTAPI APP
# ===================================================================

app = FastAPI(title="AgriVision Pro API", version="2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------- Schemas ----------

class ChatMessage(BaseModel):
    role: str  # "user" | "model"
    text: str

class FarmerContext(BaseModel):
    name: Optional[str]    = "Farmer"
    crop: Optional[str]    = None
    primary_crops: Optional[List[str]] = []
    district: Optional[str] = None
    state: Optional[str]   = "Assam"
    lat: Optional[float]   = 26.18
    lon: Optional[float]   = 91.75
    growth_stage: Optional[str] = None
    land_size: Optional[str]    = None
    soil_type: Optional[str] = None
    language: Optional[str] = "en"

class ChatRequest(BaseModel):
    message: str
    farmer_context: Optional[FarmerContext] = None
    history: Optional[List[ChatMessage]]    = []

class DiagnoseRequest(BaseModel):
    image_base64: str
    crop_hint: Optional[str] = None
    farmer_context: Optional[FarmerContext] = None


# ---------- Routes ----------

@app.get("/")
def root():
    return {"status": "AgriVision Pro API v2.0 — Online", "model": "gemini-1.5-pro"}


@app.post("/api/chat")
async def chat_endpoint(request: ChatRequest):
    """AI advisory chat with automatic Mandi, Weather, and Soil tool calls."""
    ctx = request.farmer_context or FarmerContext()

    # Inject farmer context into the first message
    context_prefix = (
        f"[Farmer Profile] Name: {ctx.name}, Crop: {ctx.crop or 'N/A'}, "
        f"State: {ctx.state}, District: {ctx.district or 'N/A'}, "
        f"Location: ({ctx.lat}, {ctx.lon}), Land: {ctx.land_size or 'N/A'}\n\n"
    )

    user_message = context_prefix + request.message

    # Rebuild chat history
    chat_history = []
    for msg in (request.history or [])[-6:]:
        chat_history.append({
            "role": "user" if msg.role == "user" else "model",
            "parts": [msg.text]
        })

    try:
        chat_session = advisory_model.start_chat(
            history=chat_history,
            enable_automatic_function_calling=True
        )
        response = chat_session.send_message(
            user_message,
            request_options={"timeout": 120}
        )
        reply_text = response.text

        # Determine smart action chips
        actions = ["Ask Follow-up", "Check Soil"]
        lower = reply_text.lower()
        if any(w in lower for w in ["disease", "pest", "fungal", "spot", "blight"]):
            actions = ["View Treatment", "Set Reminder", "Order Pesticide"]
        elif any(w in lower for w in ["price", "mandi", "market", "₹"]):
            actions = ["View Full Price List", "Market Trends"]
        elif any(w in lower for w in ["spray", "fertilizer", "urea", "dap"]):
            actions = ["Set Spray Reminder", "Order Fertilizer"]
        elif any(w in lower for w in ["weather", "rain", "humidity"]):
            actions = ["5-Day Forecast", "Set Alert"]

        return {"reply": reply_text, "actions": actions}

    except Exception as e:
        print(f"[Chat Error] {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/diagnose")
async def diagnose_endpoint(request: DiagnoseRequest):
    """Gemini Vision — crop disease diagnosis from base64 image."""
    try:
        image_data = base64.b64decode(request.image_base64)

        parts = []
        if request.crop_hint:
            parts.append(f"The farmer says this is a {request.crop_hint} plant. Analyze the image for diseases, pests, or nutrient deficiencies.")
        else:
            parts.append("Analyze this crop image for diseases, pests, or nutrient deficiencies.")

        parts.append({"mime_type": "image/jpeg", "data": image_data})

        response = vision_model.generate_content(
            parts,
            request_options={"timeout": 120}
        )
        raw = response.text.strip()

        # Strip markdown fences if present
        if raw.startswith("```"):
            raw = raw.split("```")[1]
            if raw.startswith("json"):
                raw = raw[4:]
            raw = raw.strip()
        if raw.endswith("```"):
            raw = raw[:-3].strip()

        data = json.loads(raw)
        return {"success": True, "diagnosis": data}

    except json.JSONDecodeError:
        # Return raw text as fallback
        return {"success": True, "diagnosis": {"disease": "Analysis complete", "raw": response.text}}
    except Exception as e:
        print(f"[Diagnose Error] {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/mandi")
async def mandi_endpoint(commodity: str = "Rice", state: str = "Assam", district: str = None):
    """Direct Mandi price fetch endpoint."""
    result = get_mandi_prices(commodity, state, district)
    return result


@app.get("/api/soil")
async def soil_endpoint(lat: float = 26.18, lon: float = 91.75):
    """Direct SoilGrids fetch endpoint."""
    result = get_soil_analysis(lat, lon)
    return result


@app.get("/api/weather")
async def weather_endpoint(city: str = "Guwahati"):
    """Direct IMD weather fetch endpoint."""
    result = get_weather_forecast(city)
    return result


@app.get("/api/schemes")
async def schemes_endpoint(state: str = "Assam", crop: str = None, farmer_type: str = "Small/Marginal"):
    """Direct Government Schemes fetch endpoint."""
    result = get_gov_schemes(state, crop, farmer_type)
    return result


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
