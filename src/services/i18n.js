const translations = {
    // App
    agri_nexus: { en: 'Agri Nexus', hi: 'एग्री नेक्सस', as: 'এগ্ৰি নেক্সাছ', bn: 'এগ্রি নেক্সাস' },
    good_morning: { en: 'Good Morning', hi: 'सुप्रभात', as: 'শুভ ৰাতিপুৱা', bn: 'সুপ্রভাত' },
    good_afternoon: { en: 'Good Afternoon', hi: 'नमस्ते', as: 'শুভ আবেলি', bn: 'শুভ বিকেল' },
    good_evening: { en: 'Good Evening', hi: 'शुभ संध्या', as: 'শুভ সন্ধিয়া', bn: 'শুভ সন্ধ্যা' },

    // Tabs
    home: { en: 'Home', hi: 'होम', as: 'হোম', bn: 'হোম' },
    diagnose: { en: 'Diagnose', hi: 'जाँच', as: 'চিনাক্ত', bn: 'পরীক্ষা' },
    agrox: { en: 'AgroX', hi: 'एग्रोएक्स', as: 'এগ্ৰক্স', bn: 'এগ্রোএক্স' },
    crops: { en: 'Crops', hi: 'फसलें', as: 'শস্য', bn: 'ফসল' },
    alerts: { en: 'Alerts', hi: 'अलर्ट', as: 'সতৰ্কতা', bn: 'সতর্কতা' },

    // Weather
    humidity: { en: 'Humidity', hi: 'आर्द्रता', as: 'আৰ্দ্ৰতা', bn: 'আর্দ্রতা' },
    wind: { en: 'Wind', hi: 'हवा', as: 'বতাহ', bn: 'বাতাস' },
    rain: { en: 'Rain', hi: 'बारिश', as: 'বৰষুণ', bn: 'বৃষ্টি' },
    forecast: { en: '5-Day Forecast', hi: '5-दिन का मौसम', as: '৫-দিনীয়া পূৰ্বাভাস', bn: '৫-দিনের পূর্বাভাস' },

    // Home
    diagnose_crop: { en: 'Diagnose Crop', hi: 'फसल जाँचें', as: 'শস্য পৰীক্ষা', bn: 'ফসল পরীক্ষা' },
    your_crops: { en: 'Your Crops', hi: 'आपकी फसलें', as: 'আপোনাৰ শস্য', bn: 'আপনার ফসল' },
    healthy: { en: 'Healthy', hi: 'स्वस्थ', as: 'সুস্থ', bn: 'সুস্থ' },
    monitor: { en: 'Monitor', hi: 'निगरानी', as: 'নিৰীক্ষণ', bn: 'পর্যবেক্ষণ' },

    // Diagnose
    camera: { en: 'Camera', hi: 'कैमरा', as: 'কেমেৰা', bn: 'ক্যামেরা' },
    gallery: { en: 'Gallery', hi: 'गैलरी', as: 'গেলাৰী', bn: 'গ্যালারি' },
    select_crop: { en: 'Select Crop', hi: 'फसल चुनें', as: 'শস্য বাছক', bn: 'ফসল নির্বাচন' },
    analyzing: { en: 'Analyzing...', hi: 'विश्लेषण...', as: 'বিশ্লেষণ...', bn: 'বিশ্লেষণ...' },

    // Diagnosis result
    disease: { en: 'Disease', hi: 'रोग', as: 'ৰোগ', bn: 'রোগ' },
    severity: { en: 'Severity', hi: 'गंभीरता', as: 'তীব্ৰতা', bn: 'তীব্রতা' },
    confidence: { en: 'Confidence', hi: 'विश्वास', as: 'নিশ্চিততা', bn: 'নিশ্চিততা' },
    cause: { en: 'Cause', hi: 'कारण', as: 'কাৰণ', bn: 'কারণ' },
    treatment: { en: 'Treatment', hi: 'उपचार', as: 'চিকিৎসা', bn: 'চিকিৎসা' },
    spray_window: { en: 'Spray Window', hi: 'छिड़काव का समय', as: 'স্প্ৰে সময়', bn: 'স্প্রে সময়' },

    // Actions
    set_reminder: { en: 'Set Reminder', hi: 'रिमाइंडर सेट करें', as: 'ৰিমাইণ্ডাৰ', bn: 'রিমাইন্ডার' },
    view_treatment: { en: 'View Treatment', hi: 'उपचार देखें', as: 'চিকিৎসা চাওক', bn: 'চিকিৎসা দেখুন' },
    order_input: { en: 'Order Input', hi: 'सामग्री ऑर्डर', as: 'অৰ্ডাৰ কৰক', bn: 'অর্ডার করুন' },
    consult_expert: { en: 'Consult Expert', hi: 'विशेषज्ञ परामर्श', as: 'বিশেষজ্ঞ পৰামৰ্শ', bn: 'বিশেষজ্ঞ পরামর্শ' },

    // General
    back: { en: 'Back', hi: 'वापस', as: 'পিছলৈ', bn: 'পেছনে' },
    close: { en: 'Close', hi: 'बंद', as: 'বন্ধ', bn: 'বন্ধ' },
    today: { en: 'Today', hi: 'आज', as: 'আজি', bn: 'আজ' },
    low: { en: 'Low', hi: 'कम', as: 'কম', bn: 'কম' },
    medium: { en: 'Medium', hi: 'मध्यम', as: 'মধ্যম', bn: 'মাঝারি' },
    high: { en: 'High', hi: 'उच्च', as: 'বেছি', bn: 'বেশি' },
    morning: { en: 'Morning', hi: 'सुबह', as: 'পুৱা', bn: 'সকাল' },

    // Advisory
    crop_advisory: { en: 'Crop Advisory', hi: 'फसल सलाह', as: 'শস্য পৰামৰ্শ', bn: 'ফসল পরামর্শ' },
    weather_alert: { en: 'Weather Alert', hi: 'मौसम अलर्ट', as: 'বতৰ সতৰ্কতা', bn: 'আবহাওয়া সতর্কতা' },

    // My Crops
    my_crops: { en: 'My Crops', hi: 'मेरी फसलें', as: 'মোৰ শস্য', bn: 'আমার ফসল' },
    area: { en: 'Area', hi: 'क्षेत्र', as: 'এলেকা', bn: 'এলাকা' },
    status: { en: 'Status', hi: 'स्थिति', as: 'অৱস্থা', bn: 'অবস্থা' },
    acres: { en: 'acres', hi: 'एकड़', as: 'একৰ', bn: 'একর' },
};

const LANG_KEY = 'agrinexus_lang';

export function getLang() {
    return localStorage.getItem(LANG_KEY) || 'en';
}

export function setLang(lang) {
    localStorage.setItem(LANG_KEY, lang);
}

export function t(key) {
    const lang = getLang();
    return translations[key]?.[lang] || translations[key]?.en || key;
}

export const languages = [
    { code: 'en', label: 'EN' },
    { code: 'hi', label: 'हि' },
    { code: 'as', label: 'অ' },
    { code: 'bn', label: 'বা' },
];
