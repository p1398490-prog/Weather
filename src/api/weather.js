const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export async function fetchForecast(lat, lon, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const url = `${API_URL}/api/weather?lat=${lat}&lon=${lon}`
      const res = await fetch(url)

      if (!res.ok) {
        const errorPayload = await res.json().catch(() => ({}))
        throw new Error(errorPayload.error || 'Weather fetch failed')
      }

      return res.json()
    } catch (err) {
      if (i === retries - 1) throw err
      await new Promise(r => setTimeout(r, 1000))
    }
  }
}
