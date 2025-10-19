import { useEffect } from 'react'
import './App.css'
import { UnitProvider, useUnit } from './context/UnitContext'
import useWeather from './hooks/useWeather'
import Search from './components/Search'
import WeatherCard from './components/WeatherCard'

function AppInner() {
  const { unit } = useUnit()
  const { weather, loading, error, fetchByCity, detectLocation, fetchByCoords } = useWeather()

  // when unit changes, if we have a location, refetch
  useEffect(() => {
    if (!weather) return
    // attempt to use coords if present
    if (weather.coord) {
      fetchByCoords(weather.coord.lat, weather.coord.lon, unit)
    } else if (weather.name) {
      fetchByCity(weather.name, unit)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit])

  return (
    <main>
      <h1>Weather App</h1>
      <Search onSearch={(q) => fetchByCity(q, unit)} onDetect={() => detectLocation()} />
      <WeatherCard weather={weather} loading={loading} error={error} />
      <p className="note">Tip: provide an OpenWeather API key in <code>/.env</code> as VITE_OPENWEATHER_KEY</p>
    </main>
  )
}

export default function App() {
  return (
    <UnitProvider>
      <AppInner />
    </UnitProvider>
  )
}
