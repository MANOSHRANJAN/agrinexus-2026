// Mandi price data for commodities across India
export const mandis = [
    { id: 'guwahati', name: 'Guwahati Mandi', state: 'Assam', district: 'Kamrup Metro', distance: 0 },
    { id: 'nagaon', name: 'Nagaon Mandi', state: 'Assam', district: 'Nagaon', distance: 120 },
    { id: 'jorhat', name: 'Jorhat Mandi', state: 'Assam', district: 'Jorhat', distance: 310 },
    { id: 'tezpur', name: 'Tezpur Mandi', state: 'Assam', district: 'Sonitpur', distance: 180 },
    { id: 'silchar', name: 'Silchar Mandi', state: 'Assam', district: 'Cachar', distance: 340 },
    { id: 'azadpur', name: 'Azadpur Mandi', state: 'Delhi', district: 'North Delhi', distance: 1800 },
    { id: 'vashi', name: 'Vashi APMC', state: 'Maharashtra', district: 'Navi Mumbai', distance: 2400 },
    { id: 'yeshwanthpur', name: 'Yeshwanthpur Mandi', state: 'Karnataka', district: 'Bangalore', distance: 2800 },
];

export const commodities = [
    {
        id: 'paddy', name: 'Paddy (Rice)', unit: 'quintal', icon: '🌾',
        prices: {
            guwahati: { current: 2180, min: 2050, max: 2300, trend: 'up', change: +3.2 },
            nagaon: { current: 2120, min: 2000, max: 2200, trend: 'stable', change: +0.5 },
            jorhat: { current: 2150, min: 2080, max: 2250, trend: 'up', change: +2.1 },
            tezpur: { current: 2100, min: 2010, max: 2180, trend: 'down', change: -1.2 },
            silchar: { current: 2200, min: 2100, max: 2350, trend: 'up', change: +4.1 },
            azadpur: { current: 2450, min: 2300, max: 2600, trend: 'up', change: +2.8 },
            vashi: { current: 2380, min: 2200, max: 2500, trend: 'stable', change: +0.3 },
            yeshwanthpur: { current: 2520, min: 2400, max: 2650, trend: 'up', change: +1.9 },
        },
        history7d: [2050, 2080, 2100, 2120, 2150, 2170, 2180],
        history30d: [1950, 1980, 2000, 2020, 2010, 2040, 2060, 2050, 2080, 2100, 2090, 2110, 2130, 2120, 2140, 2160, 2150, 2170, 2180, 2190, 2175, 2185, 2200, 2195, 2180, 2170, 2185, 2190, 2180, 2180],
        msp: 2203,
        demandForecast: 'high'
    },
    {
        id: 'mustard', name: 'Mustard', unit: 'quintal', icon: '🌼',
        prices: {
            guwahati: { current: 5200, min: 4800, max: 5500, trend: 'up', change: +5.1 },
            nagaon: { current: 5050, min: 4700, max: 5300, trend: 'up', change: +3.8 },
            azadpur: { current: 5600, min: 5200, max: 5900, trend: 'up', change: +4.2 },
        },
        history7d: [4900, 4950, 5000, 5050, 5100, 5150, 5200],
        history30d: [4500, 4520, 4580, 4600, 4650, 4700, 4720, 4780, 4800, 4850, 4880, 4900, 4920, 4950, 4980, 5000, 5020, 5050, 5080, 5100, 5120, 5140, 5150, 5160, 5170, 5180, 5190, 5195, 5200, 5200],
        msp: 5650,
        demandForecast: 'high'
    },
    {
        id: 'potato', name: 'Potato', unit: 'quintal', icon: '🥔',
        prices: {
            guwahati: { current: 1200, min: 1000, max: 1400, trend: 'down', change: -2.5 },
            nagaon: { current: 1150, min: 950, max: 1300, trend: 'down', change: -3.1 },
            azadpur: { current: 1050, min: 900, max: 1200, trend: 'down', change: -4.2 },
            vashi: { current: 1100, min: 950, max: 1250, trend: 'stable', change: -0.5 },
        },
        history7d: [1280, 1260, 1240, 1230, 1220, 1210, 1200],
        history30d: [1400, 1380, 1370, 1360, 1350, 1340, 1330, 1320, 1310, 1300, 1290, 1280, 1280, 1270, 1260, 1260, 1250, 1240, 1240, 1230, 1230, 1220, 1220, 1210, 1210, 1210, 1200, 1200, 1200, 1200],
        msp: null,
        demandForecast: 'medium'
    },
    {
        id: 'onion', name: 'Onion', unit: 'quintal', icon: '🧅',
        prices: {
            guwahati: { current: 2800, min: 2500, max: 3200, trend: 'up', change: +8.2 },
            azadpur: { current: 2600, min: 2200, max: 3000, trend: 'up', change: +6.5 },
            vashi: { current: 2500, min: 2100, max: 2900, trend: 'up', change: +7.1 },
            yeshwanthpur: { current: 2700, min: 2300, max: 3100, trend: 'up', change: +5.9 },
        },
        history7d: [2450, 2500, 2550, 2600, 2650, 2750, 2800],
        history30d: [2000, 2050, 2100, 2080, 2120, 2150, 2200, 2180, 2220, 2250, 2300, 2280, 2320, 2350, 2400, 2380, 2420, 2450, 2480, 2500, 2520, 2550, 2580, 2600, 2620, 2650, 2680, 2700, 2750, 2800],
        msp: null,
        demandForecast: 'very-high'
    },
    {
        id: 'tomato', name: 'Tomato', unit: 'quintal', icon: '🍅',
        prices: {
            guwahati: { current: 3500, min: 2800, max: 4200, trend: 'up', change: +12.5 },
            azadpur: { current: 3200, min: 2600, max: 3800, trend: 'up', change: +10.2 },
            vashi: { current: 3000, min: 2400, max: 3600, trend: 'up', change: +9.8 },
            yeshwanthpur: { current: 2800, min: 2200, max: 3400, trend: 'stable', change: +1.2 },
        },
        history7d: [2800, 2900, 3000, 3100, 3200, 3350, 3500],
        history30d: [1800, 1900, 2000, 2100, 2000, 2100, 2200, 2300, 2200, 2300, 2400, 2500, 2450, 2500, 2600, 2700, 2650, 2700, 2800, 2900, 2850, 2900, 3000, 3100, 3050, 3100, 3200, 3300, 3400, 3500],
        msp: null,
        demandForecast: 'high'
    },
    {
        id: 'tea', name: 'Tea (CTC)', unit: 'kg', icon: '🍵',
        prices: {
            guwahati: { current: 285, min: 240, max: 340, trend: 'stable', change: +0.8 },
            jorhat: { current: 295, min: 250, max: 350, trend: 'up', change: +2.1 },
            tezpur: { current: 275, min: 230, max: 320, trend: 'stable', change: -0.3 },
            silchar: { current: 270, min: 225, max: 315, trend: 'down', change: -1.5 },
        },
        history7d: [280, 282, 283, 284, 284, 285, 285],
        history30d: [270, 272, 273, 274, 275, 276, 277, 278, 278, 279, 280, 280, 281, 281, 282, 282, 283, 283, 283, 284, 284, 284, 284, 285, 285, 285, 285, 285, 285, 285],
        msp: null,
        demandForecast: 'stable'
    },
    {
        id: 'jute', name: 'Raw Jute', unit: 'quintal', icon: '🧶',
        prices: {
            guwahati: { current: 4800, min: 4500, max: 5200, trend: 'up', change: +3.5 },
            nagaon: { current: 4700, min: 4400, max: 5100, trend: 'up', change: +2.8 },
        },
        history7d: [4600, 4620, 4650, 4680, 4720, 4760, 4800],
        history30d: [4200, 4250, 4280, 4300, 4320, 4350, 4380, 4400, 4420, 4450, 4470, 4500, 4520, 4540, 4560, 4580, 4600, 4620, 4640, 4650, 4660, 4680, 4700, 4720, 4740, 4750, 4760, 4770, 4790, 4800],
        msp: 5050,
        demandForecast: 'medium'
    },
    {
        id: 'turmeric', name: 'Turmeric', unit: 'quintal', icon: '🟡',
        prices: {
            guwahati: { current: 12500, min: 11000, max: 14000, trend: 'up', change: +6.2 },
            azadpur: { current: 13200, min: 12000, max: 15000, trend: 'up', change: +5.8 },
            yeshwanthpur: { current: 14500, min: 13000, max: 16000, trend: 'up', change: +7.1 },
        },
        history7d: [11500, 11800, 12000, 12100, 12200, 12350, 12500],
        history30d: [10000, 10200, 10400, 10500, 10700, 10900, 11000, 11100, 11200, 11300, 11400, 11500, 11500, 11600, 11700, 11800, 11900, 12000, 12000, 12100, 12100, 12200, 12200, 12300, 12300, 12350, 12400, 12400, 12450, 12500],
        msp: null,
        demandForecast: 'very-high'
    },
];

// Transport cost estimation (₹ per km per quintal)
export const transportRates = {
    truck: 3.5,
    tempo: 5.0,
    pickup: 7.0,
};

export function estimateTransportCost(distanceKm, quintals, vehicleType = 'truck') {
    const rate = transportRates[vehicleType] || transportRates.truck;
    return Math.round(distanceKm * quintals * rate);
}

export function getBestMandi(commodityId) {
    const commodity = commodities.find(c => c.id === commodityId);
    if (!commodity) return null;
    let best = null;
    let bestPrice = 0;
    for (const [mandiId, priceData] of Object.entries(commodity.prices)) {
        if (priceData.current > bestPrice) {
            bestPrice = priceData.current;
            best = { mandiId, ...priceData, mandi: mandis.find(m => m.id === mandiId) };
        }
    }
    return best;
}
