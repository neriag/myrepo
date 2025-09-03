import React from 'react';

interface WeatherDisplayProps {
  temperature: number;
  humidity: number;
  description: string;
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ temperature, humidity, description }) => {
  return (
    <div className="weather-card">
      <h2>Current Weather</h2>
      <p>Temperature: {temperature}°C</p>
      <p>Humidity: {humidity}%</p>
      <p>Description: {description}</p>
    </div>
  );
};

export default WeatherDisplay;
