const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 3001;
const dbDir = path.join(__dirname, 'data');
const dbPath = path.join(dbDir, 'app.db');

if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new sqlite3.Database(dbPath);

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

function runSql(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

function getSql(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row || null);
    });
  });
}

function allSql(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

async function initializeDatabase() {
  await runSql(`
    CREATE TABLE IF NOT EXISTS regions (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      lat REAL NOT NULL,
      lon REAL NOT NULL,
      description TEXT,
      type TEXT
    )
  `);

  await runSql(`
    CREATE TABLE IF NOT EXISTS favorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      region_id TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(region_id)
    )
  `);

  const regions = [
    { id: 'bishkek', name: 'Бишкек', lat: 42.8746, lon: 74.5698, description: 'Столица Кыргызстана', type: 'city' },
    { id: 'chuy', name: 'Чуй', lat: 42.8146, lon: 74.6, description: 'Область в северной части страны', type: 'region' },
    { id: 'talas', name: 'Талас', lat: 42.5167, lon: 72.2167, description: 'Горный регион с долинами', type: 'region' },
    { id: 'issyk-kul', name: 'Иссык-Кул', lat: 42.4608, lon: 76.9528, description: 'Озёрный регион', type: 'region' },
    { id: 'naryn', name: 'Нарын', lat: 41.4289, lon: 75.9911, description: 'Высокогорный регион', type: 'region' },
    { id: 'osh', name: 'Ош', lat: 40.513, lon: 72.8165, description: 'Южный город страны', type: 'city' },
    { id: 'jalalabad', name: 'Жалал-Абад', lat: 40.9458, lon: 72.787, description: 'Южная область Кыргызстана', type: 'region' },
    { id: 'batken', name: 'Баткен', lat: 40.0614, lon: 70.8115, description: 'Регион на юго-западе', type: 'region' }
  ];

  for (const region of regions) {
    await runSql(
      `INSERT OR IGNORE INTO regions (id, name, lat, lon, description, type) VALUES (?, ?, ?, ?, ?, ?)`,
      [region.id, region.name, region.lat, region.lon, region.description, region.type]
    );
  }
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', database: 'sqlite' });
});

app.get('/api/regions', async (req, res) => {
  try {
    const rows = await allSql('SELECT * FROM regions ORDER BY name');
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ error: 'Не удалось получить регионы', details: error.message });
  }
});

app.get('/api/regions/:id', async (req, res) => {
  try {
    const row = await getSql('SELECT * FROM regions WHERE id = ?', [req.params.id]);
    if (!row) {
      return res.status(404).json({ error: 'Регион не найден' });
    }
    return res.json(row);
  } catch (error) {
    return res.status(500).json({ error: 'Не удалось получить регион', details: error.message });
  }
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

app.post('/api/favorites', async (req, res) => {
  const { regionId } = req.body;

  if (!regionId) {
    return res.status(400).json({ error: 'regionId обязателен' });
  }

  try {
    await runSql(`INSERT OR IGNORE INTO favorites (region_id) VALUES (?)`, [regionId]);
    const row = await getSql('SELECT region_id FROM favorites WHERE region_id = ?', [regionId]);
    return res.status(201).json({ success: true, favorite: row });
  } catch (error) {
    return res.status(500).json({ error: 'Не удалось сохранить избранное', details: error.message });
  }
});

if (require.main === module) {
  initializeDatabase()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Backend running on http://localhost:${PORT}`);
      });
    })
    .catch((error) => {
      console.error('Database init failed:', error);
      process.exit(1);
    });
}

module.exports = {
  app,
  buildWeatherResponse,
  initializeDatabase,
  db
};
