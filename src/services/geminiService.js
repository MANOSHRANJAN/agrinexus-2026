/**
 * AgriVision Pro — Gemini Service
 * Connects to the FastAPI backend for AI chat and vision diagnosis.
 */

const API_BASE = 'http://localhost:8000';

/**
 * Send a message to the Gemini advisory chat with farmer context.
 * The backend automatically calls Mandi / Weather / Soil APIs as needed.
 */
export async function sendChatMessage({ message, farmerContext, history = [] }) {
  try {
    const res = await fetch(`${API_BASE}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        farmer_context: {
          name:         farmerContext?.name         || 'Farmer',
          crop:         farmerContext?.crop         || null,
          district:     farmerContext?.district     || null,
          state:        farmerContext?.state        || 'Assam',
          lat:          farmerContext?.lat          || 26.18,
          lon:          farmerContext?.lon          || 91.75,
          growth_stage: farmerContext?.growth_stage || null,
          land_size:    farmerContext?.land_size    || null,
        },
        history: history.map(m => ({ role: m.role, text: m.text })),
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json(); // { reply, actions }
  } catch (err) {
    console.error('[Gemini Chat Error]', err);
    return {
      reply: "I'm having trouble connecting to AgriVision servers. Please check your internet or restart the backend.",
      actions: ['Retry', 'Go Offline'],
    };
  }
}

/**
 * Analyse a crop image using Gemini Vision.
 * @param {string} base64Image - Base64 encoded JPEG/PNG
 * @param {string} cropHint - Optional crop name hint
 * @param {object} farmerContext - Farmer profile object
 */
export async function analyzeCropImage({ base64Image, cropHint, farmerContext }) {
  try {
    // Strip data URI prefix if present
    const clean = base64Image.replace(/^data:image\/[a-z]+;base64,/, '');
    const res = await fetch(`${API_BASE}/api/diagnose`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        image_base64: clean,
        crop_hint: cropHint || null,
        farmer_context: farmerContext || {},
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data.diagnosis || data;
  } catch (err) {
    console.error('[Gemini Vision Error]', err);
    return null;
  }
}

/**
 * Fetch live Mandi prices directly.
 */
export async function fetchMandiPrices({ commodity = 'Rice', state = 'Assam', district = null }) {
  try {
    const params = new URLSearchParams({ commodity, state });
    if (district) params.set('district', district);
    const res = await fetch(`${API_BASE}/api/mandi?${params}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data.records || [];
  } catch (err) {
    console.error('[Mandi API Error]', err);
    return [];
  }
}

/**
 * Fetch SoilGrids data for coordinates.
 */
export async function fetchSoilData({ lat = 26.18, lon = 91.75 }) {
  try {
    const res = await fetch(`${API_BASE}/api/soil?lat=${lat}&lon=${lon}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('[Soil API Error]', err);
    return null;
  }
}

/**
 * Fetch IMD weather for a city.
 */
export async function fetchWeather({ city = 'Guwahati' }) {
  try {
    const res = await fetch(`${API_BASE}/api/weather?city=${encodeURIComponent(city)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('[Weather API Error]', err);
    return null;
  }
}
