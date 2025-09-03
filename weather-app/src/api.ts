const API_KEY = import.meta.env.VITE_OPENWEATHERMAP_API_KEY;
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export interface WeatherData {
  main: {
    temp: number;
    humidity: number;
  };
  weather: {
    description: string;
  }[];
}

export const getWeatherData = async (city: string): Promise<WeatherData> => {
  const response = await fetch(`${API_BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`);
  if (!response.ok) {
    throw new Error('Weather data not found');
  }
  return response.json();
};
