// Farmer profile management - localStorage-backed
const STORAGE_KEY = 'agrinexus_farmer_profile';

const defaultProfile = {
    name: '',
    phone: '',
    village: '',
    district: 'Kamrup',
    state: 'Assam',
    soilType: 'loamy',
    crops: ['paddy'],
    farmSize: 2,
    farmUnit: 'acres',
    irrigationType: 'rainfed',
    onboarded: false,
    joinDate: null,
    // History
    consultations: [],
    purchases: [],
    diagnoses: [],
};

export function getProfile() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) return JSON.parse(stored);
    } catch (e) { /* ignore */ }
    return { ...defaultProfile };
}

export function saveProfile(profile) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch (e) { /* ignore */ }
}

export function updateProfile(updates) {
    const profile = getProfile();
    const updated = { ...profile, ...updates };
    saveProfile(updated);
    return updated;
}

export function isOnboarded() {
    return getProfile().onboarded;
}

export function completeOnboarding(data) {
    return updateProfile({
        ...data,
        onboarded: true,
        joinDate: new Date().toISOString(),
    });
}

export function addDiagnosis(diagnosis) {
    const profile = getProfile();
    profile.diagnoses = [
        { ...diagnosis, date: new Date().toISOString() },
        ...profile.diagnoses,
    ].slice(0, 50);
    saveProfile(profile);
}

export function addPurchase(purchase) {
    const profile = getProfile();
    profile.purchases = [
        { ...purchase, date: new Date().toISOString() },
        ...profile.purchases,
    ].slice(0, 50);
    saveProfile(profile);
}

export function addConsultation(consultation) {
    const profile = getProfile();
    profile.consultations = [
        { ...consultation, date: new Date().toISOString() },
        ...profile.consultations,
    ].slice(0, 50);
    saveProfile(profile);
}

// Districts data
export const assamDistricts = [
    'Baksa', 'Barpeta', 'Biswanath', 'Bongaigaon', 'Cachar', 'Charaideo',
    'Chirang', 'Darrang', 'Dhemaji', 'Dhubri', 'Dibrugarh', 'Dima Hasao',
    'Goalpara', 'Golaghat', 'Hailakandi', 'Hojai', 'Jorhat', 'Kamrup',
    'Kamrup Metro', 'Karbi Anglong', 'Karimganj', 'Kokrajhar', 'Lakhimpur',
    'Majuli', 'Morigaon', 'Nagaon', 'Nalbari', 'Sivasagar', 'Sonitpur',
    'South Salmara', 'Tinsukia', 'Udalguri', 'West Karbi Anglong',
];

export const irrigationTypes = [
    { id: 'rainfed', name: 'Rainfed', icon: '🌧️' },
    { id: 'canal', name: 'Canal Irrigation', icon: '🏞️' },
    { id: 'tubewell', name: 'Tubewell / Borewell', icon: '💧' },
    { id: 'drip', name: 'Drip Irrigation', icon: '💦' },
    { id: 'sprinkler', name: 'Sprinkler', icon: '🚿' },
    { id: 'pond', name: 'Farm Pond', icon: '🏊' },
];
