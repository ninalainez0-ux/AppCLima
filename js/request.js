const key = 'cbe3dd267a18f6c89943b3eff94f1ed7';

// Obtener clima actual
const requestCity = async (city) => {
    const baseURL = 'https://api.openweathermap.org/data/2.5/weather';
    const query = `?q=${city}&appid=${key}&lang=es`;
    const response = await fetch(baseURL + query);
    const data = await response.json();
    return data;
};

// Obtener pronóstico de los próximos días
const requestForecast = async (city) => {
    const baseURL = 'https://api.openweathermap.org/data/2.5/forecast';
    const query = `?q=${city}&appid=${key}&lang=es`;
    const response = await fetch(baseURL + query);
    const data = await response.json();
    return data;
};