import React from 'react';

const WeatherCard = ({ weather }) => {
  if (!weather || !weather.location) return null;

  const { location, current } = weather;

  return (
    <div
      style={{
        background: '#f0f4f8',
        borderRadius: '10px',
        padding: '20px',
        margin: '30px auto',
        width: '300px',
        textAlign: 'center',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
      }}
    >
      <h2>{location.name}, {location.country}</h2>
      <img src={current.condition.icon} alt={current.condition.text} />
      <h3>{current.temp_c}°C — {current.condition.text}</h3>
      <p>Feels like: {current.feelslike_c}°C</p>
      <p>Humidity: {current.humidity}%</p>
      <p>Wind: {current.wind_kph} kph {current.wind_dir}</p>
    </div>
  );
};

export default WeatherCard;
