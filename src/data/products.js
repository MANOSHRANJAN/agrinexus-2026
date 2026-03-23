// Comprehensive agricultural product data
export const products = [
  // Seeds
  { id: 1, name: 'Ranjit Sub-1 Paddy Seed', category: 'seeds', price: 85, originalPrice: 120, unit: 'kg', rating: 4.8, reviews: 342, image: '🌾', badge: 'Best Seller', crop: 'paddy', region: 'assam', description: 'High-yielding submergence tolerant paddy variety ideal for Assam flood-prone areas. Matures in 140-145 days.', specs: { variety: 'Ranjit Sub-1', maturity: '140-145 days', yield: '4.5-5.0 t/ha', season: 'Kharif' }},
  { id: 2, name: 'Pusa Basmati 1121 Seeds', category: 'seeds', price: 180, originalPrice: 220, unit: 'kg', rating: 4.7, reviews: 256, image: '🌾', badge: 'Premium', crop: 'rice', region: 'all', description: 'Extra-long grain aromatic rice variety. Excellent cooking quality with elongation ratio > 2.5.', specs: { variety: 'Pusa Basmati 1121', maturity: '135-140 days', yield: '4.0-4.5 t/ha', season: 'Kharif' }},
  { id: 3, name: 'HD-3226 Wheat Seed', category: 'seeds', price: 65, originalPrice: 80, unit: 'kg', rating: 4.6, reviews: 189, image: '🌾', crop: 'wheat', region: 'all', description: 'Rust-resistant wheat variety for Northern Plains. High protein content.', specs: { variety: 'HD-3226', maturity: '120-125 days', yield: '5.5-6.0 t/ha', season: 'Rabi' }},
  { id: 4, name: 'Assam Lemon Seed Pack', category: 'seeds', price: 45, unit: 'pack', rating: 4.5, reviews: 98, image: '🍋', crop: 'lemon', region: 'assam', description: 'Assam variety citrus seeds. Excellent for home gardens and commercial orchards.' },
  { id: 5, name: 'Hybrid Tomato Seeds (Arka Rakshak)', category: 'seeds', price: 350, originalPrice: 420, unit: 'pack (10g)', rating: 4.9, reviews: 412, image: '🍅', badge: 'Top Rated', crop: 'tomato', region: 'all', description: 'Triple disease resistant hybrid. Excellent shelf life and vibrant red color.', specs: { variety: 'Arka Rakshak', maturity: '65-70 days', yield: '80-90 t/ha', season: 'All Season' }},

  // Fertilizers
  { id: 6, name: 'Urea (46% N)', category: 'fertilizers', price: 266, unit: '45 kg bag', rating: 4.4, reviews: 1520, image: '🧪', crop: 'all', region: 'all', description: 'Standard nitrogen fertilizer for all crops. Apply at tillering and panicle initiation stage.', specs: { nitrogen: '46%', type: 'Chemical', form: 'Prilled' }},
  { id: 7, name: 'DAP (18:46:0)', category: 'fertilizers', price: 1350, unit: '50 kg bag', rating: 4.5, reviews: 890, image: '🧪', badge: 'Essential', crop: 'all', region: 'all', description: 'Diammonium Phosphate - primary phosphorus source. Best applied as basal dose.', specs: { nitrogen: '18%', phosphorus: '46%', type: 'Chemical' }},
  { id: 8, name: 'MOP (60% K₂O)', category: 'fertilizers', price: 870, unit: '50 kg bag', rating: 4.3, reviews: 675, image: '🧪', crop: 'all', region: 'all', description: 'Muriate of Potash for potassium nutrition. Essential for grain filling and quality.' },
  { id: 9, name: 'Vermicompost Premium', category: 'fertilizers', price: 450, originalPrice: 550, unit: '50 kg bag', rating: 4.8, reviews: 234, image: '🌿', badge: 'Organic', crop: 'all', region: 'all', description: 'Premium earthworm compost. Enriched with NPK, humic acid, and beneficial microbes.', specs: { type: 'Organic', npk: '1.5:1:1', humic: '> 5%' }},
  { id: 10, name: 'Zinc Sulphate (21%)', category: 'fertilizers', price: 85, unit: 'kg', rating: 4.6, reviews: 312, image: '🧪', crop: 'paddy', region: 'all', description: 'Essential micronutrient for paddy. Apply 25 kg/ha at transplanting.', specs: { zinc: '21%', sulphur: '10%', type: 'Micronutrient' }},

  // Pesticides
  { id: 11, name: 'Neem Oil (Azadirachtin 1500ppm)', category: 'pesticides', price: 320, unit: 'litre', rating: 4.7, reviews: 567, image: '🛡️', badge: 'Bio', crop: 'all', region: 'all', description: 'Organic pest repellent. Effective against aphids, whitefly, and mealybugs.' },
  { id: 12, name: 'Chlorpyrifos 20% EC', category: 'pesticides', price: 450, unit: 'litre', rating: 4.2, reviews: 445, image: '🛡️', crop: 'all', region: 'all', description: 'Broad-spectrum insecticide for stem borer, leaf folder in paddy.' },
  { id: 13, name: 'Mancozeb 75% WP', category: 'pesticides', price: 280, unit: 'kg', rating: 4.4, reviews: 321, image: '🛡️', crop: 'all', region: 'all', description: 'Contact fungicide for blast, blight, and downy mildew management.' },
  { id: 14, name: 'Trichoderma Viride', category: 'pesticides', price: 180, unit: 'kg', rating: 4.8, reviews: 198, image: '🌿', badge: 'Bio', crop: 'all', region: 'all', description: 'Biological fungicide for soil-borne diseases. Seed and soil treatment.' },
  { id: 15, name: 'Imidacloprid 17.8% SL', category: 'pesticides', price: 520, unit: 'litre', rating: 4.3, reviews: 267, image: '🛡️', crop: 'all', region: 'all', description: 'Systemic insecticide for sucking pests - BPH, WBPH, jassids.' },

  // Tools & Equipment
  { id: 16, name: 'Heavy Duty Sprayer (16L)', category: 'tools', price: 2800, originalPrice: 3500, unit: 'piece', rating: 4.6, reviews: 156, image: '🔧', badge: 'Sale', crop: 'all', region: 'all', description: 'Battery-operated knapsack sprayer. 4-5 hours run time. Adjustable nozzle.' },
  { id: 17, name: 'Soil Testing Kit', category: 'tools', price: 1200, unit: 'kit', rating: 4.5, reviews: 89, image: '🔬', badge: 'New', crop: 'all', region: 'all', description: 'Test pH, NPK, and organic carbon at home. 50 tests per kit.' },
  { id: 18, name: 'Drip Irrigation Kit (1 acre)', category: 'tools', price: 8500, originalPrice: 12000, unit: 'set', rating: 4.7, reviews: 67, image: '💧', badge: 'Subsidy', crop: 'all', region: 'all', description: 'Complete drip system with main line, laterals, drippers, and filter.' },
  { id: 19, name: 'Mini Rotavator', category: 'tools', price: 45000, originalPrice: 52000, unit: 'piece', rating: 4.4, reviews: 34, image: '🚜', crop: 'all', region: 'all', description: 'Power tiller attachment for seedbed preparation. 42 blades.' },

  // Bio-inputs
  { id: 20, name: 'Rhizobium Culture', category: 'bio-inputs', price: 60, unit: 'packet', rating: 4.5, reviews: 234, image: '🦠', crop: 'pulses', region: 'all', description: 'Nitrogen-fixing biofertilizer for pulses and legumes. Seed treatment.' },
  { id: 21, name: 'PSB Culture', category: 'bio-inputs', price: 65, unit: 'packet', rating: 4.4, reviews: 189, image: '🦠', crop: 'all', region: 'all', description: 'Phosphorus Solubilizing Bacteria. Increases P availability in soil.' },
  { id: 22, name: 'Jeevamrut Concentrate', category: 'bio-inputs', price: 150, unit: 'litre', rating: 4.7, reviews: 134, image: '🌿', badge: 'Natural', crop: 'all', region: 'all', description: 'Fermented bio-stimulant for soil health. Rich in beneficial microorganisms.' },
];

export const categories = [
  { id: 'all', name: 'All', icon: '🏪' },
  { id: 'seeds', name: 'Seeds', icon: '🌱' },
  { id: 'fertilizers', name: 'Fertilizers', icon: '🧪' },
  { id: 'pesticides', name: 'Pesticides', icon: '🛡️' },
  { id: 'tools', name: 'Tools', icon: '🔧' },
  { id: 'bio-inputs', name: 'Bio-inputs', icon: '🦠' },
];
