// AI Chat Service - Pattern-matching response engine for the Crop Doctor
const responses = {
    greetings: [
        "Namaskar! 🙏 I'm your AI Crop Doctor. How can I help you today? You can ask me about crop diseases, fertilizers, mandi prices, or anything farming related!",
        "Welcome to Agri Nexus! 🌾 I'm here to help you with crop health, fertilizer advice, market prices, and more. What would you like to know?",
    ],

    // Disease diagnosis responses
    diseases: {
        'yellow leaves': {
            diagnosis: 'Nitrogen Deficiency',
            confidence: 92,
            description: 'The yellowing of older/lower leaves is a classic symptom of nitrogen deficiency. This is very common in paddy during the tillering stage.',
            treatment: [
                'Apply Urea at 45 kg/acre as top dressing immediately',
                'Ensure standing water of 2-3 cm during application',
                'Second dose of 30 kg/acre after 15 days if yellowing persists',
            ],
            products: [{ name: 'Urea (46% N)', price: 266, id: 6 }],
            recovery: '7-10 days with proper application',
            severity: 'Medium',
        },
        'brown spots': {
            diagnosis: 'Brown Spot Disease (Helminthosporium)',
            confidence: 88,
            description: 'Brown oval spots on leaves indicate Brown Spot disease caused by Bipolaris oryzae. Common in nutrient-deficient soils.',
            treatment: [
                'Spray Mancozeb 75% WP at 2.5 g/litre',
                'Apply potash fertilizer to strengthen plant immunity',
                'Improve soil nutrition with balanced NPK',
                'Remove severely infected leaves',
            ],
            products: [{ name: 'Mancozeb 75% WP', price: 280, id: 13 }],
            recovery: '10-14 days',
            severity: 'High',
        },
        'blast': {
            diagnosis: 'Rice Blast (Magnaporthe oryzae)',
            confidence: 95,
            description: 'Spindle-shaped lesions with gray centers on leaves. This is one of the most devastating rice diseases worldwide.',
            treatment: [
                'Spray Tricyclazole 75% WP at 0.6 g/litre immediately',
                'Drain excess water from field',
                'Reduce nitrogen doses in next application',
                'Apply potash to improve disease resistance',
            ],
            products: [{ name: 'Mancozeb 75% WP', price: 280, id: 13 }],
            recovery: '14-21 days',
            severity: 'Critical',
        },
        'pest': {
            diagnosis: 'Stem Borer Infestation',
            confidence: 85,
            description: 'Dead hearts in vegetative stage or whiteheads at flowering indicate stem borer attack.',
            treatment: [
                'Apply Chlorpyrifos 20% EC at 2.5 ml/litre',
                'Use pheromone traps for monitoring',
                'Remove and destroy infected tillers',
                'Apply Trichogramma egg parasitoids (biological control)',
            ],
            products: [{ name: 'Chlorpyrifos 20% EC', price: 450, id: 12 }],
            recovery: '15-20 days, prevent next generation',
            severity: 'High',
        },
        'wilt': {
            diagnosis: 'Bacterial Wilt (Ralstonia solanacearum)',
            confidence: 90,
            description: 'Sudden wilting of the plant during daytime, gradual yellowing. Common in tomato and potato.',
            treatment: [
                'Remove and destroy infected plants immediately',
                'Apply Trichoderma viride in soil',
                'Practice crop rotation with non-solanaceous crops',
                'Ensure proper drainage',
            ],
            products: [{ name: 'Trichoderma Viride', price: 180, id: 14 }],
            recovery: 'Prevention focused - 30 days for soil treatment',
            severity: 'Critical',
        },
    },

    // Fertilizer-related
    fertilizer: {
        'rice': 'For rice/paddy cultivation:\n\n📋 **Recommended Schedule:**\n• Basal: DAP 100 kg/ha + MOP 40 kg/ha + ZnSO₄ 25 kg/ha\n• 1st Top Dress (21 days): Urea 65 kg/ha\n• 2nd Top Dress (45 days): Urea 45 kg/ha + MOP 30 kg/ha\n\n💰 Estimated cost: ₹3,500-4,200/acre\n\nWould you like me to help you buy these fertilizers?',
        'wheat': 'For wheat cultivation:\n\n📋 **Recommended Schedule:**\n• At Sowing: DAP 130 kg/ha + MOP 50 kg/ha + Urea 55 kg/ha\n• CRI Stage (21 days): Urea 65 kg/ha\n• Heading (65 days): Urea 30 kg/ha\n\n💰 Estimated cost: ₹4,000-4,800/acre',
        'general': 'I can provide fertilizer recommendations! Please tell me:\n1. Which crop are you growing?\n2. What is your soil type?\n3. Current growth stage?\n\nOr use the **AgroX** module for detailed analysis!',
    },

    // Mandi prices
    mandi: 'I can check mandi prices for you! 📊\n\nPopular commodities today:\n• Paddy: ₹2,180/qtl (Guwahati) ↑3.2%\n• Mustard: ₹5,200/qtl (Guwahati) ↑5.1%\n• Potato: ₹1,200/qtl (Guwahati) ↓2.5%\n• Onion: ₹2,800/qtl (Guwahati) ↑8.2%\n\n🏆 Best prices at Azadpur Mandi, Delhi\n\nCheck the **Mandi** tab for detailed analysis and trends!',

    // Weather
    weather: '🌤️ **Weather Advisory for Assam:**\n\nCurrent: 24°C, Partly Cloudy\nHumidity: 78%\nRainfall: Light showers expected\n\n⚠️ **Advisory:**\n• Postpone spraying operations for 2 days\n• Good conditions for transplanting\n• Ensure field drainage before rains\n\nPlan your activities accordingly!',

    // Sell
    sell: '💰 **Ready to sell your produce?**\n\nI can help you:\n1. Check best mandi prices\n2. Compare nearby mandis\n3. Estimate transport costs\n4. Connect with buyers\n\nWhat crop would you like to sell and how much quantity?',

    // Expert
    expert: '👨‍🌾 **Expert Consultation Available!**\n\nOur agronomists are available:\n• Dr. Rajesh Sharma - Crop Diseases\n• Dr. Priya Bora - Soil Science\n• Dr. Anil Kumar - Market Advisory\n\nModes: Chat | Voice Call | Video\n\nGo to **Expert** tab to book a session!',

    // Fallback
    fallback: "I understand your concern. Let me help you with that! 🌱\n\nHere's what I can do:\n• 🔍 Diagnose crop diseases (send a photo!)\n• 🧪 Recommend fertilizers\n• 📊 Check mandi prices\n• 💊 Pest management advice\n• 👨‍🌾 Connect with experts\n• 🛒 Help you buy/sell\n\nPlease describe your issue in more detail, or use the quick actions below!",
};

function findBestMatch(message) {
    const lower = message.toLowerCase();

    // Greetings
    if (/^(hi|hello|hey|namaskar|namaste|good\s*(morning|evening|afternoon))/.test(lower)) {
        return { type: 'greeting', data: responses.greetings[Math.floor(Math.random() * responses.greetings.length)] };
    }

    // Disease keywords
    for (const [keyword, data] of Object.entries(responses.diseases)) {
        if (lower.includes(keyword)) {
            return { type: 'disease', data };
        }
    }
    if (lower.includes('yellow') || lower.includes('pale') || lower.includes('chloro')) {
        return { type: 'disease', data: responses.diseases['yellow leaves'] };
    }
    if (lower.includes('spot') || lower.includes('brown') || lower.includes('lesion')) {
        return { type: 'disease', data: responses.diseases['brown spots'] };
    }
    if (lower.includes('insect') || lower.includes('bug') || lower.includes('borer') || lower.includes('worm')) {
        return { type: 'disease', data: responses.diseases['pest'] };
    }
    if (lower.includes('wilt') || lower.includes('dying') || lower.includes('dead')) {
        return { type: 'disease', data: responses.diseases['wilt'] };
    }

    // Fertilizer
    if (lower.includes('fertilizer') || lower.includes('urea') || lower.includes('dap') || lower.includes('nutrient') || lower.includes('npk')) {
        if (lower.includes('rice') || lower.includes('paddy') || lower.includes('dhan')) {
            return { type: 'text', data: responses.fertilizer['rice'] };
        }
        if (lower.includes('wheat') || lower.includes('gehu')) {
            return { type: 'text', data: responses.fertilizer['wheat'] };
        }
        return { type: 'text', data: responses.fertilizer['general'] };
    }

    // Mandi / Price
    if (lower.includes('price') || lower.includes('mandi') || lower.includes('market') || lower.includes('rate') || lower.includes('daam')) {
        return { type: 'text', data: responses.mandi };
    }

    // Weather
    if (lower.includes('weather') || lower.includes('rain') || lower.includes('forecast') || lower.includes('mausam')) {
        return { type: 'text', data: responses.weather };
    }

    // Sell
    if (lower.includes('sell') || lower.includes('bech') || lower.includes('buyer')) {
        return { type: 'text', data: responses.sell };
    }

    // Expert
    if (lower.includes('expert') || lower.includes('doctor') || lower.includes('consult') || lower.includes('talk')) {
        return { type: 'text', data: responses.expert };
    }

    // Image diagnosis
    if (lower.includes('photo') || lower.includes('image') || lower.includes('picture') || lower.includes('diagnose')) {
        return { type: 'text', data: '📸 Please upload a photo of your crop and I\'ll diagnose the issue!\n\nTap the camera icon below to take a photo or select from gallery.\n\nFor best results:\n• Take a close-up of affected leaves\n• Include both healthy and affected parts\n• Ensure good lighting' };
    }

    return { type: 'text', data: responses.fallback };
}

export function getAIResponse(message) {
    return new Promise((resolve) => {
        // Simulate AI processing time
        const delay = 800 + Math.random() * 1200;
        setTimeout(() => {
            resolve(findBestMatch(message));
        }, delay);
    });
}

export function getDiagnosisFromImage() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const diseases = Object.values(responses.diseases);
            const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
            resolve({ type: 'disease', data: randomDisease });
        }, 2000);
    });
}
