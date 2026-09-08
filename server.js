const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

function buildWeatherResponse(payload) {
  return {
    current_weather: payload.current_weather ?? null,
    daily: {
      time: payload.daily?.time ?? [],
      temperature_2m_max: payload.daily?.temperature_2m_max ?? [],
      temperature_2m_min: payload.daily?.temperature_2m_min ?? [],
      precipitation_sum: payload.daily?.precipitation_sum ?? []
    }
  };
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/weather', async (req, res) => {
  const { lat, lon } = req.query;

  if (!lat || !lon) {
    return res.status(400).json({ error: 'Параметры lat и lon обязательны' });
  }

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Open-Meteo API error: ${response.status}`);
    }

    const data = await response.json();
    return res.json(buildWeatherResponse(data));
  } catch (error) {
    return res.status(500).json({
      error: 'Не удалось получить прогноз погоды',
      details: error.message
    });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
  });
}

module.exports = {
  app,
  buildWeatherResponse
};
