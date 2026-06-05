const BACKEND_URL = "https://weather-app-server-production-33c8.up.railway.app"; // HAVE TO BE PUBLIC TO ACCESS MY SERVER DEPLOYED ON RAILWAY

const apiFetch = {
  async searchCities(query) {
    const response = await fetch(`${BACKEND_URL}/api/search?q=${query}`);

    const data = await response.json();
    return data;
  },

  async fetchWeather(cityName) {
    const response = await fetch(
      `${BACKEND_URL}/api/weather?cityName=${cityName}`,
    );
    const data = await response.json();
    if (data.cod !== 200) throw new Error("City not found");
    return data;
  },

  async fetchForecast(cityName) {
    const response = await fetch(
      `${BACKEND_URL}/api/forecast?cityName=${cityName}`,
    );

    const data = await response.json();
    return data;
  },
};

export default apiFetch;
