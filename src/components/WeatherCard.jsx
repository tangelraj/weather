import { useUnit } from '../context/UnitContext'

function Spinner() {
  return <div className="spinner" aria-hidden="true" />
}

export default function WeatherCard({ weather, loading, error }) {
  const { unit, toggleUnit } = useUnit()

  if (loading) return (
    <div className="weather-card">
      <Spinner />
      <p>Loading...</p>
    </div>
  )

  if (error) return (
    <div className="weather-card error">{error}</div>
  )

  if (!weather) return (
    <div className="weather-card">Search for a city or detect your location.</div>
  )

  const temp = Math.round(weather.main.temp)
  const humidity = weather.main.humidity
  const desc = weather.weather?.[0]?.description || ''
  const city = `${weather.name}, ${weather.sys?.country || ''}`

  const unitLabel = unit === 'metric' ? '°C' : '°F'

  return (
    <div className="weather-card">
      <div className="card-head">
        <h2>{city}</h2>
        <button onClick={toggleUnit} className="toggle">Switch to {unit === 'metric' ? 'Fahrenheit' : 'Celsius'}</button>
      </div>
      <div className="metrics">
        <div className="temp">{temp}{unitLabel}</div>
        <div className="info">{desc}</div>
        <div className="info">Humidity: {humidity}%</div>
      </div>
    </div>
  )
}
