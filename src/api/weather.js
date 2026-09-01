export async function fetchForecast(lat, lon, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto`
      const res = await fetch(url)
      if (!res.ok) throw new Error('Weather fetch failed')
      return res.json()
    } catch (err) {
      if (i === retries - 1) throw err
      await new Promise(r => setTimeout(r, 1000))
    }
  }
}
