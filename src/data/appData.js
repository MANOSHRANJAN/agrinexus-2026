// Centralized mock data — based on user's spec JSON

export const locationData = {
    state: 'Assam',
    district: 'Kamrup',
    village: 'Ulubari',
    city: 'Guwahati',
    lat: 26.18,
    lon: 91.75,
};

export const weatherData = {
    current: {
        temp_c: 32,
        humidity: 78,
        rain_probability: 0.40,
        wind_kph: 6,
        condition: 'Partly Cloudy',
        icon: '⛅',
    },
    forecast: [
        { day: 'Tue', rain: 0.40, temp: 32, icon: '🌧' },
        { day: 'Wed', rain: 0.65, temp: 31, icon: '🌧' },
        { day: 'Thu', rain: 0.70, temp: 30, icon: '🌧' },
        { day: 'Fri', rain: 0.20, temp: 33, icon: '☀️' },
        { day: 'Sat', rain: 0.10, temp: 34, icon: '☀️' },
    ],
    disease_risk: 'high_fungal',
    advisory: {
        en: 'High humidity may spread disease. Avoid irrigation today.',
        hi: 'उच्च आर्द्रता से बीमारी फैल सकती है। आज सिंचाई से बचें।',
        as: 'বেছি আৰ্দ্ৰতাই ৰোগ বিয়পাব পাৰে। আজি জলসিঞ্চন নকৰিব।',
        bn: 'উচ্চ আর্দ্রতায় রোগ ছড়াতে পারে। আজ সেচ এড়ান।',
    },
};

export const diagnosisData = {
    crop: {
        id: 'rice',
        name: { en: 'Rice', hi: 'धान', as: 'ধান', bn: 'ধান' },
        confidence: 0.96,
        icon: '🌾',
    },
    disease: {
        id: 'brown_spot',
        name: { en: 'Brown Spot', hi: 'ब्राउन स्पॉट', as: 'ব্ৰাউন স্পট', bn: 'ব্রাউন স্পট' },
        scientific: 'Bipolaris oryzae',
        confidence: 0.92,
        severity: 0.58,
        severity_label: 'medium',
        risk_level: 'medium',
    },
    symptoms: ['brown circular lesions', 'yellow halo', 'leaf spotting'],
    cause: {
        en: 'Fungal spores infected the rice leaves due to high humidity and leaf wetness. Prolonged moisture and dense canopy created favorable conditions for fungal growth.',
        hi: 'उच्च आर्द्रता और पत्तों के गीलेपन के कारण फंगल बीजाणुओं ने धान की पत्तियों को संक्रमित किया। लंबे समय तक नमी ने फंगल के विकास के लिए अनुकूल परिस्थितियां बनाईं।',
        as: 'উচ্চ আৰ্দ্ৰতা আৰু পাতৰ তিতা অৱস্থাৰ বাবে ফাংগাছৰ বিজাণুৱে ধানৰ পাতত সংক্ৰমণ কৰিছে। দীৰ্ঘদিনীয়া আৰ্দ্ৰতায় ফাংগাছৰ বৃদ্ধিৰ বাবে অনুকূল পৰিৱেশ সৃষ্টি কৰিছে।',
        bn: 'উচ্চ আর্দ্রতা এবং পাতার ভেজা অবস্থার কারণে ছত্রাকের স্পোর ধানের পাতায় সংক্রমিত হয়েছে। দীর্ঘস্থায়ী আর্দ্রতা ছত্রাক বৃদ্ধির জন্য অনুকূল পরিস্থিতি তৈরি করেছে।',
    },
    treatment: [
        { type: 'fungicide', name: 'Mancozeb', dose: '2 g per liter water', method: 'foliar spray', priority: 'high', interval_days: 7, max_applications: 3 },
        { type: 'systemic fungicide', name: 'Carbendazim', dose: '1 g per liter water', method: 'foliar spray' },
        { type: 'fertilizer', action: 'Apply Potash (25 kg/acre) to improve disease resistance' },
        { type: 'fertilizer', action: 'Apply Zinc sulfate (5 kg/acre) to strengthen leaf tissue' },
        { type: 'precaution', action: 'Avoid excess irrigation' },
        { type: 'precaution', action: 'Ensure field drainage' },
        { type: 'precaution', action: 'Remove heavily infected leaves' },
        { type: 'precaution', action: 'Maintain plant spacing' }
    ],
    spray_window: {
        best_time: 'morning',
        weather_reason: 'no rain and low wind (20-30°C)',
        next_safe_day: '2026-02-25',
    },
    weather_advice: {
        risk: 'high humidity may accelerate spread',
        action: { en: 'Spray Mancozeb 2 g/L.', hi: 'मैनकोजेब 2 ग्राम/लीटर छिड़काव करें।', as: 'মেনকোজেব ২ গ্ৰাম/লিটাৰ স্প্ৰে কৰক।', bn: 'ম্যানকোজেব ২ গ্রাম/লিটার স্প্রে করুন।' },
        urgency: 'medium',
    },
    ai_confidence: {
        overall: 0.91,
        image_quality: 0.88,
        crop_model: 0.96,
        disease_model: 0.92,
    },
    risk_assessment: {
        current_risk: 'medium',
        weather_linked_risk: 'high humidity may accelerate spread',
        yield_impact_if_untreated: '10-25% loss'
    }
};

export const multilingual = {
    en: { crop: 'Rice', disease: 'Brown Spot', advice: 'Spray Mancozeb 2 g/L.', summary: 'Fungal disease detected in rice.' },
    hi: { crop: 'धान', disease: 'ब्राउन स्पॉट', advice: 'मैनकोजेब 2 ग्राम/लीटर छिड़काव करें।', summary: 'धान में फंगल रोग पाया गया।' },
    as: { crop: 'ধান', disease: 'ব্ৰাউন স্পট', advice: 'মেনকোজেব ২ গ্ৰাম/লিটাৰ স্প্ৰে কৰক।', summary: 'ধানত ফাংগাছ ৰোগ ধৰা পৰিছে।' },
    bn: { crop: 'ধান', disease: 'ব্রাউন স্পট', advice: 'ম্যানকোজেব ২ গ্রাম/লিটার স্প্রে করুন।', summary: 'ধানের ফাঙ্গাস রোগ সনাক্ত হয়েছে।' },
};

export const userCrops = [
    { id: 'rice', name: { en: 'Rice', hi: 'धान', as: 'ধান', bn: 'ধান' }, icon: '🌾', area: '2 acres', status: 'healthy' },
    { id: 'tomato', name: { en: 'Tomato', hi: 'टमाटर', as: 'বিলাহী', bn: 'টমেটো' }, icon: '🍅', area: '0.5 acre', status: 'monitor' },
];

export const cropList = ['Rice', 'Wheat', 'Tomato', 'Potato', 'Tea', 'Banana', 'Other'];

export const alertsData = [
    { id: 1, text: 'High humidity today — fungal risk increased', severity: 'high', time: '2h ago' },
    { id: 2, text: 'Spray window tomorrow 6–9 AM', severity: 'medium', time: '5h ago' },
    { id: 3, text: 'PMFBY deadline in 5 days', severity: 'info', time: '1d ago' },
    { id: 4, text: 'Rice harvest recommended in 2 weeks', severity: 'low', time: '1d ago' },
];

export const agroxSuggestions = [
    'Set spray reminder',
    'Order fungicide',
    'View similar cases',
    'Ask AgroX',
    'Contact agronomist'
];
