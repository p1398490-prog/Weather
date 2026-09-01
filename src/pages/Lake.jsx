import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import lakes from '../data/lakes.json'
import { fetchForecast } from '../api/weather'

const lakeDescriptions = {
  "issyk-kul": "Второе по величине высокогорное озеро в мире. Кристально чистая вода, популярный курорт.",
  "son-kul": "Альпийское озеро в горах. Живописные пейзажи и нетронутая природа.",
  "alakol": "Озеро в восточной части Кыргызстана. Горячие источники неподалёку.",
  "chatyr-kul": "Высокогорное озеро в Тянь-Шане. Отличное место для туризма и рыбалки.",
  "toktogul": "Крупное водохранилище, источник энергии. Красивые горные берега.",
  "sary-chelek": "Уникальное озеро в ущелье. Редкие виды животных и растений, заповедник."
}

export default function Lake(){
  const { id } = useParams()
  const lake = lakes.find(l=>l.id===id)
  const [data, setData] = useState(null)
  const [err, setErr] = useState(null)

  useEffect(()=>{
    if (!lake) return
    fetchForecast(lake.lat, lake.lon).then(d=>setData(d)).catch(e=>setErr(e.message))
  },[lake])

  if (!lake) return <div style={{color:'#fff',paddingLeft:20,paddingRight:20}}>Озеро не найдено. <Link to="/lakes" style={{color:'#fff'}}>Вернуться</Link></div>

  return (
    <div style={{color:'#fff',paddingLeft:20,paddingRight:20}}>
      <div style={{marginBottom:24}}>
        <h2 style={{fontSize:'clamp(28px, 6vw, 36px)',margin:'0 0 8px 0'}}>💧 {lake.name}</h2>
        <p style={{opacity:0.9,margin:'0 0 8px 0',fontSize:'clamp(12px, 3vw, 14px)'}}>Координаты: {lake.lat.toFixed(2)}, {lake.lon.toFixed(2)}</p>
        <p style={{opacity:0.9,margin:0,fontWeight:600,fontSize:'clamp(12px, 3vw, 14px)'}}>🌊 Глубина: {lake.depth}м</p>
      </div>
      {err && <div style={{background:'rgba(255,0,0,0.2)',border:'1px solid rgba(255,0,0,0.5)',color:'#fff',padding:16,borderRadius:8,marginBottom:16}}>⚠️ Ошибка: {err}</div>}
      {!data && !err && <div style={{textAlign:'center',padding:40,fontSize:18}}>⏳ Загрузка прогноза…</div>}
      {data && (
        <div style={{marginTop:12}}>
          <div style={{background:'rgba(255,255,255,0.1)',border:'1px solid rgba(255,255,255,0.2)',padding:20,borderRadius:12,marginBottom:24}}>
            <h3 style={{margin:'0 0 16px 0',fontSize:'clamp(20px, 5vw, 24px)'}}>🌡️ Текущая погода</h3>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(clamp(140px, 35vw, 200px),1fr))',gap:12}}>
              <div style={{background:'rgba(102,126,234,0.2)',padding:12,borderRadius:8}}>
                <div style={{opacity:0.9,marginBottom:4,fontSize:'clamp(12px, 3vw, 14px)'}}>Температура</div>
                <div style={{fontSize:'clamp(20px, 5vw, 28px)',fontWeight:700}}>{data.current_weather?.temperature}°C</div>
              </div>
              <div style={{background:'rgba(102,126,234,0.2)',padding:12,borderRadius:8}}>
                <div style={{opacity:0.9,marginBottom:4,fontSize:'clamp(12px, 3vw, 14px)'}}>Направление ветра</div>
                <div style={{fontSize:'clamp(20px, 5vw, 28px)',fontWeight:700}}>{data.current_weather?.winddirection}°</div>
              </div>
            </div>
          </div>
          <h3 style={{fontSize:'clamp(20px, 5vw, 24px)',marginBottom:16}}>📅 Прогноз по дням</h3>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(clamp(140px, 35vw, 200px),1fr))',gap:8}}>
            {data.daily.time.map((t, i)=> (
              <div key={t} style={{background:'rgba(255,255,255,0.95)',color:'#333',padding:12,borderRadius:12,boxShadow:'0 4px 12px rgba(0,0,0,0.1)'}}>
                <div style={{fontWeight:700,fontSize:'clamp(13px, 3vw, 16px)',marginBottom:8,color:'#667eea'}}>{t}</div>
                <div style={{marginBottom:6,fontSize:'clamp(11px, 2.5vw, 13px)'}}><span style={{opacity:0.7}}>Макс:</span> <strong>{Math.round(data.daily.temperature_2m_max[i])}°</strong></div>
                <div style={{marginBottom:6,fontSize:'clamp(11px, 2.5vw, 13px)'}}><span style={{opacity:0.7}}>Мин:</span> <strong>{Math.round(data.daily.temperature_2m_min[i])}°</strong></div>
                <div style={{fontSize:'clamp(11px, 2.5vw, 13px)'}}><span style={{opacity:0.7}}>Осадки:</span> <strong>{data.daily.precipitation_sum[i]} мм</strong></div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div style={{marginTop:32}}>
        <Link to="/lakes" style={{
          display:'inline-block',
          background:'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color:'#fff',
          padding:'12px 24px',
          borderRadius:8,
          fontWeight:600,
          textDecoration:'none'
        }}>
          ← Вернуться к озёрам
        </Link>
      </div>
    </div>
  )
}
