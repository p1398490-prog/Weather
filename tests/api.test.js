const test = require('node:test');
const assert = require('node:assert/strict');
const { buildWeatherResponse } = require('../server');

test('buildWeatherResponse returns current weather and daily forecast', () => {
  const payload = {
    current_weather: {
      temperature: 26,
      winddirection: 45,
      windspeed: 10,
      weathercode: 1,
      time: '2026-09-08T12:00'
    },
    daily: {
      time: ['2026-09-08', '2026-09-09'],
      temperature_2m_max: [29, 30],
      temperature_2m_min: [18, 19],
      precipitation_sum: [0, 2]
    }
  };

  const result = buildWeatherResponse(payload);

  assert.equal(result.current_weather.temperature, 26);
  assert.equal(result.daily.time.length, 2);
  assert.equal(result.daily.precipitation_sum[1], 2);
});
