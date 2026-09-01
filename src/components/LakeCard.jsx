import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchForecast } from '../api/weather'

const lakeDescriptions = {
  "issyk-kul": "Второе по величине высокогорное озеро в мире. Кристально чистая вода, популярный курорт.",
  "son-kul": "Альпийское озеро в горах. Живописные пейзажи и нетронутая природа.",
  "alakol": "Озеро в восточной части Кыргызстана. Горячие источники неподалёку.",
  "chatyr-kul": "Высокогорное озеро в Тянь-Шане. Отличное место для туризма и рыбалки.",
  "toktogul": "Крупное водохранилище, источник энергии. Красивые горные берега.",
  "sary-chelek": "Уникальное озеро в ущелье. Редкие виды животных и растений, заповедник."
}

export default function LakeCard({ lake }){
  const [temp, setTemp] = useState(null)

  useEffect(()=>{
    let mounted = true
    fetchForecast(lake.lat, lake.lon).then(d=>{
      if (mounted) setTemp(d.current_weather?.temperature ?? null)
    }).catch(()=>{})
    return ()=> mounted = false
  },[lake])

  return (
    <div style={{
      background:'linear-gradient(135deg, #fff 0%, #f5f7ff 100%)',
      border:'none',
      padding:20,
      borderRadius:12,
      boxShadow:'0 4px 15px rgba(0,0,0,0.1)',
      transition:'transform 0.3s ease, box-shadow 0.3s ease',
      cursor:'pointer',
      display:'flex',
      flexDirection:'column',
      justifyContent:'space-between'
    }} onMouseEnter={e=>{
      e.currentTarget.style.transform='translateY(-8px)';
      e.currentTarget.style.boxShadow='0 8px 25px rgba(102,126,234,0.3)';
    }} onMouseLeave={e=>{
      e.currentTarget.style.transform='translateY(0)';
      e.currentTarget.style.boxShadow='0 4px 15px rgba(0,0,0,0.1)';
    }}>
      <div>
        <div style={{fontWeight:700,fontSize:'clamp(16px, 4vw, 18px)',color:'#667eea',marginBottom:8}}>{lake.name}</div>
        <div style={{fontSize:'clamp(11px, 2.5vw, 12px)',color:'#764ba2',fontWeight:600,marginBottom:8}}>🌊 Глубина: {lake.depth}м</div>
        <div style={{fontSize:'clamp(12px, 3vw, 13px)',color:'#666',marginBottom:12,lineHeight:1.5}}>
          {lakeDescriptions[lake.id] || 'Озеро Кыргызстана'}
        </div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{fontSize:'clamp(12px, 3vw, 14px)',color:'#666',opacity:0.8}}>Температура</div>
          <div style={{fontSize:'clamp(20px, 5vw, 24px)',fontWeight:700,color:'#764ba2'}}>{temp!==null? `${Math.round(temp)}°` : '—'}</div>
        </div>
      </div>
      <div style={{marginTop:16}}>
        <Link to={`/lake/${lake.id}`} style={{
          display:'inline-block',
          background:'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color:'#fff',
          padding:'clamp(8px, 2vw, 10px) 16px',
          borderRadius:6,
          fontWeight:600,
          fontSize:'clamp(12px, 3vw, 14px)',
          width:'100%',
          textAlign:'center',
          textDecoration:'none'
        }}>
          Смотреть погоду →
        </Link>
      </div>
    </div>
  )
}
