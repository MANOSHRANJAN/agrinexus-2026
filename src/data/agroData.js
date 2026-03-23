// AgroX - Smart fertilizer & crop advisory data
export const crops = [
    { id: 'paddy', name: 'Paddy (Rice)', icon: '🌾', seasons: ['Kharif'], soils: ['clay', 'loamy', 'alluvial'] },
    { id: 'wheat', name: 'Wheat', icon: '🌾', seasons: ['Rabi'], soils: ['loamy', 'clay-loam', 'sandy-loam'] },
    { id: 'mustard', name: 'Mustard', icon: '🌼', seasons: ['Rabi'], soils: ['loamy', 'sandy-loam'] },
    { id: 'potato', name: 'Potato', icon: '🥔', seasons: ['Rabi'], soils: ['sandy-loam', 'loamy'] },
    { id: 'tomato', name: 'Tomato', icon: '🍅', seasons: ['Kharif', 'Rabi'], soils: ['loamy', 'sandy-loam', 'red'] },
    { id: 'tea', name: 'Tea', icon: '🍵', seasons: ['Year-round'], soils: ['acidic', 'loamy', 'laterite'] },
    { id: 'jute', name: 'Jute', icon: '🧶', seasons: ['Kharif'], soils: ['alluvial', 'loamy', 'clay'] },
    { id: 'sugarcane', name: 'Sugarcane', icon: '🎋', seasons: ['Year-round'], soils: ['loamy', 'clay-loam', 'alluvial'] },
    { id: 'maize', name: 'Maize', icon: '🌽', seasons: ['Kharif', 'Rabi'], soils: ['loamy', 'sandy-loam', 'alluvial'] },
    { id: 'lemon', name: 'Lemon', icon: '🍋', seasons: ['Year-round'], soils: ['loamy', 'sandy-loam'] },
];

export const soilTypes = [
    { id: 'clay', name: 'Clay', ph: '6.0-7.5', waterRetention: 'High' },
    { id: 'loamy', name: 'Loamy', ph: '6.0-7.0', waterRetention: 'Medium' },
    { id: 'sandy-loam', name: 'Sandy Loam', ph: '5.5-7.0', waterRetention: 'Low-Medium' },
    { id: 'alluvial', name: 'Alluvial', ph: '6.5-8.0', waterRetention: 'Medium' },
    { id: 'clay-loam', name: 'Clay Loam', ph: '6.0-7.5', waterRetention: 'Medium-High' },
    { id: 'laterite', name: 'Laterite', ph: '4.5-6.0', waterRetention: 'Low' },
    { id: 'acidic', name: 'Acidic', ph: '4.0-5.5', waterRetention: 'Low-Medium' },
    { id: 'red', name: 'Red Soil', ph: '5.5-6.5', waterRetention: 'Low' },
    { id: 'black', name: 'Black (Regur)', ph: '7.0-8.5', waterRetention: 'Very High' },
];

export const growthStages = [
    { id: 'seedling', name: 'Seedling / Nursery', days: '0-20' },
    { id: 'vegetative', name: 'Vegetative', days: '20-50' },
    { id: 'tillering', name: 'Tillering', days: '30-60' },
    { id: 'flowering', name: 'Flowering / Panicle', days: '60-80' },
    { id: 'grain-filling', name: 'Grain Filling', days: '80-110' },
    { id: 'maturity', name: 'Maturity / Harvest', days: '110-140' },
];

// Fertilizer recommendation engine
export const fertilizerSchedules = {
    paddy: {
        clay: [
            {
                stage: 'Basal (Before Transplanting)', fertilizers: [
                    { name: 'DAP', dose: '100 kg/ha', npk: '18:46:0', purpose: 'Phosphorus for root development' },
                    { name: 'MOP', dose: '40 kg/ha', npk: '0:0:60', purpose: 'Potassium for plant vigor' },
                    { name: 'Zinc Sulphate', dose: '25 kg/ha', npk: 'Zn 21%', purpose: 'Prevents khaira disease' },
                ], timing: 'Day 0', icon: '🌱'
            },
            {
                stage: 'Tillering (1st Top Dress)', fertilizers: [
                    { name: 'Urea', dose: '65 kg/ha', npk: '46:0:0', purpose: 'Nitrogen for tiller production' },
                ], timing: 'Day 21-25', icon: '🌿'
            },
            {
                stage: 'Panicle Initiation (2nd Top Dress)', fertilizers: [
                    { name: 'Urea', dose: '45 kg/ha', npk: '46:0:0', purpose: 'Nitrogen for grain development' },
                    { name: 'MOP', dose: '30 kg/ha', npk: '0:0:60', purpose: 'Potassium for grain filling' },
                ], timing: 'Day 45-50', icon: '🌾'
            },
        ],
        loamy: [
            {
                stage: 'Basal (Before Transplanting)', fertilizers: [
                    { name: 'DAP', dose: '90 kg/ha', npk: '18:46:0', purpose: 'Phosphorus for root system' },
                    { name: 'MOP', dose: '50 kg/ha', npk: '0:0:60', purpose: 'Potassium base' },
                    { name: 'Zinc Sulphate', dose: '20 kg/ha', npk: 'Zn 21%', purpose: 'Micronutrient supplement' },
                ], timing: 'Day 0', icon: '🌱'
            },
            {
                stage: 'Tillering', fertilizers: [
                    { name: 'Urea', dose: '55 kg/ha', npk: '46:0:0', purpose: 'Nitrogen boost' },
                ], timing: 'Day 20-25', icon: '🌿'
            },
            {
                stage: 'Panicle Initiation', fertilizers: [
                    { name: 'Urea', dose: '40 kg/ha', npk: '46:0:0', purpose: 'Late nitrogen' },
                ], timing: 'Day 45-50', icon: '🌾'
            },
        ],
    },
    wheat: {
        loamy: [
            {
                stage: 'Basal (At Sowing)', fertilizers: [
                    { name: 'DAP', dose: '130 kg/ha', npk: '18:46:0', purpose: 'Phosphorus for germination' },
                    { name: 'MOP', dose: '50 kg/ha', npk: '0:0:60', purpose: 'Potassium base nutrition' },
                    { name: 'Urea', dose: '55 kg/ha', npk: '46:0:0', purpose: 'Starter nitrogen' },
                ], timing: 'Day 0', icon: '🌱'
            },
            {
                stage: 'CRI Stage (1st Irrigation)', fertilizers: [
                    { name: 'Urea', dose: '65 kg/ha', npk: '46:0:0', purpose: 'Crown root initiation support' },
                ], timing: 'Day 21', icon: '🌿'
            },
            {
                stage: 'Heading', fertilizers: [
                    { name: 'Urea', dose: '30 kg/ha', npk: '46:0:0', purpose: 'Grain protein development' },
                ], timing: 'Day 65-70', icon: '🌾'
            },
        ],
    },
    tomato: {
        loamy: [
            {
                stage: 'Transplanting', fertilizers: [
                    { name: 'Vermicompost', dose: '5 t/ha', npk: 'Organic', purpose: 'Soil conditioning' },
                    { name: 'DAP', dose: '155 kg/ha', npk: '18:46:0', purpose: 'Root establishment' },
                    { name: 'MOP', dose: '85 kg/ha', npk: '0:0:60', purpose: 'Fruit quality' },
                ], timing: 'Day 0', icon: '🌱'
            },
            {
                stage: 'Vegetative Growth', fertilizers: [
                    { name: 'Urea', dose: '55 kg/ha', npk: '46:0:0', purpose: 'Vegetative growth' },
                    { name: 'Boron', dose: '1 kg/ha', npk: 'B 20%', purpose: 'Flower retention' },
                ], timing: 'Day 25-30', icon: '🌿'
            },
            {
                stage: 'Fruiting', fertilizers: [
                    { name: 'Calcium Nitrate', dose: '25 kg/ha', npk: '15.5:0:0', purpose: 'Prevents blossom end rot' },
                    { name: 'MOP', dose: '40 kg/ha', npk: '0:0:60', purpose: 'Fruit size & color' },
                ], timing: 'Day 50-55', icon: '🍅'
            },
        ],
    },
};

export const nutrientDeficiencies = [
    { nutrient: 'Nitrogen (N)', symptoms: 'Yellowing of older leaves, stunted growth, pale green color', solution: 'Apply Urea 45 kg/acre in 2 split doses', severity: 'high', icon: '🟡' },
    { nutrient: 'Phosphorus (P)', symptoms: 'Purple/reddish discoloration, delayed maturity, poor root growth', solution: 'Apply DAP 50 kg/acre as basal', severity: 'medium', icon: '🟣' },
    { nutrient: 'Potassium (K)', symptoms: 'Leaf edge browning (scorch), weak stems, poor grain filling', solution: 'Apply MOP 30 kg/acre', severity: 'medium', icon: '🟤' },
    { nutrient: 'Zinc (Zn)', symptoms: 'Khaira disease in paddy, white patches, reduced tillering', solution: 'Apply Zinc Sulphate 10 kg/acre', severity: 'high', icon: '⚪' },
    { nutrient: 'Iron (Fe)', symptoms: 'Interveinal chlorosis on young leaves', solution: 'Spray Ferrous Sulphate 0.5% solution', severity: 'low', icon: '🟠' },
    { nutrient: 'Boron (B)', symptoms: 'Hollow stem, poor flower set, cracking of fruits', solution: 'Apply Borax 5 kg/acre', severity: 'medium', icon: '🔵' },
];

export function getRecommendation(cropId, soilId) {
    const cropSchedule = fertilizerSchedules[cropId];
    if (!cropSchedule) {
        const defaultCrop = fertilizerSchedules.paddy;
        return defaultCrop.clay || defaultCrop[Object.keys(defaultCrop)[0]];
    }
    return cropSchedule[soilId] || cropSchedule[Object.keys(cropSchedule)[0]];
}

export function estimateCost(schedule) {
    const prices = { 'Urea': 6, 'DAP': 27, 'MOP': 17.4, 'Zinc Sulphate': 85, 'Vermicompost': 9, 'Calcium Nitrate': 45, 'Boron': 350, 'Borax': 60 };
    let total = 0;
    schedule.forEach(stage => {
        stage.fertilizers.forEach(f => {
            const qty = parseFloat(f.dose);
            const unit = f.dose.includes('t/ha') ? qty * 1000 : qty;
            const pricePerKg = prices[f.name] || 10;
            total += unit * pricePerKg;
        });
    });
    return Math.round(total / 2.47); // Convert per hectare to per acre approx
}
