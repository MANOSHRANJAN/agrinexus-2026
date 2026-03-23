// Mock weather service
const weatherData = {
    assam: {
        current: {
            temp: 24,
            feelsLike: 26,
            humidity: 78,
            wind: 12,
            windDir: 'SW',
            condition: 'Partly Cloudy',
            icon: '⛅',
            uv: 5,
            visibility: 8,
            pressure: 1012,
        },
        forecast: [
            { day: 'Today', high: 28, low: 18, condition: 'Partly Cloudy', icon: '⛅', rain: 20 },
            { day: 'Tomorrow', high: 26, low: 17, condition: 'Light Rain', icon: '🌦️', rain: 65 },
            { day: 'Wed', high: 25, low: 16, condition: 'Rainy', icon: '🌧️', rain: 80 },
            { day: 'Thu', high: 27, low: 17, condition: 'Cloudy', icon: '☁️', rain: 30 },
            { day: 'Fri', high: 29, low: 18, condition: 'Sunny', icon: '☀️', rain: 10 },
            { day: 'Sat', high: 30, low: 19, condition: 'Sunny', icon: '☀️', rain: 5 },
            { day: 'Sun', high: 28, low: 18, condition: 'Partly Cloudy', icon: '⛅', rain: 15 },
        ],
        advisory: [
            { type: 'warning', message: 'Light to moderate rainfall expected in next 48 hours. Postpone spraying operations.' },
            { type: 'tip', message: 'Good conditions for transplanting paddy seedlings after the rain.' },
            { type: 'info', message: 'Humidity levels favorable for fungal disease outbreak. Apply preventive fungicide spray.' },
        ],
    },
};

export function getWeather(state = 'assam') {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(weatherData[state] || weatherData.assam);
        }, 300);
    });
}

export function getWeatherSync(state = 'assam') {
    return weatherData[state] || weatherData.assam;
}
