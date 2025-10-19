import { useState, useCallback } from 'react'

// This hook uses Open-Meteo (no API key) for geocoding and forecast.
// Geocoding: https://geocoding-api.open-meteo.com/v1/search?name=<city>&count=1
// Forecast: https://api.open-meteo.com/v1/forecast?latitude=<lat>&longitude=<lon>&current_weather=true&hourly=relativehumidity_2m&timezone=auto&temperature_unit=<celsius|fahrenheit>

function weatherCodeToDesc(code) {
  // Minimal mapping of Open-Meteo weather codes to descriptions.
  const map = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Drizzle: Light',
    53: 'Drizzle: Moderate',
    55: 'Drizzle: Dense',
    61: 'Rain: Slight',
    63: 'Rain: Moderate',
    65: 'Rain: Heavy',
    71: 'Snow: Slight',
    73: 'Snow: Moderate',
    75: 'Snow: Heavy',
    80: 'Rain showers: Slight',
    81: 'Rain showers: Moderate',
    82: 'Rain showers: Violent',
  }
  return map[code] || `Weather code ${code}`
}

export default function useWeather() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchByCoords = useCallback(async (lat, lon, unit = 'metric', _meta = {}) => {
    setLoading(true)
    setError(null)
    try {
      const tempUnit = unit === 'imperial' ? 'fahrenheit' : 'celsius'
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m&timezone=auto&temperature_unit=${tempUnit}`
      const res = await fetch(url)
      if (!res.ok) throw new Error('Failed to fetch forecast')
      const data = await res.json()

      const curr = data.current_weather || null
      let humidity = null
      if (data.hourly && Array.isArray(data.hourly.time) && Array.isArray(data.hourly.relativehumidity_2m)) {
        const times = data.hourly.time
        const hums = data.hourly.relativehumidity_2m
        // find nearest index for current time
        const nowIso = curr?.time || times[times.length - 1]
        const idx = times.indexOf(nowIso)
        if (idx >= 0) humidity = hums[idx]
        else humidity = hums[hums.length - 1]
      }

      const description = curr ? weatherCodeToDesc(curr.weathercode) : ''

      // Map into OpenWeather-like shape used by the app
      const result = {
        name: _meta.name || `${_meta.name || ''}`.trim() || '',
        coord: { lat: Number(lat), lon: Number(lon) },
        main: {
          temp: curr ? curr.temperature : null,
          humidity: humidity,
        },
        sys: { country: _meta.country || '' },
        weather: [{ description }],
      }

      // If name wasn't provided, try to include a readable label using timezone or lat/lon
      if (!result.name) result.name = data.timezone || `${lat.toFixed(2)}, ${lon.toFixed(2)}`

      setWeather(result)
    } catch (err) {
      setError(err.message || 'Failed to fetch')
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchByCity = useCallback(async (city, unit = 'metric') => {
    if (!city) return
    setLoading(true)
    setError(null)
    try {
      const geo = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
      const res = await fetch(geo)
      if (!res.ok) throw new Error('City not found')
      const data = await res.json()
      if (!data.results || data.results.length === 0) throw new Error('City not found')
      const top = data.results[0]
      const lat = top.latitude
      const lon = top.longitude
      const meta = { name: top.name, country: top.country }
      // delegate to coords fetch which will map shape
      await fetchByCoords(lat, lon, unit, meta)
    } catch (err) {
      setError(err.message || 'Failed to fetch')
      setWeather(null)
      setLoading(false)
    }
  }, [fetchByCoords])

  // helper to auto-detect using geolocation
  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported')
      return
    }
    setLoading(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords
        fetchByCoords(latitude, longitude)
      },
      (err) => {
        setError(err.message || 'Geolocation permission denied')
        setLoading(false)
      },
    )
  }, [fetchByCoords])

  return {
    weather,
    loading,
    error,
    fetchByCity,
    fetchByCoords,
    detectLocation,
    setWeather,
  }
}
