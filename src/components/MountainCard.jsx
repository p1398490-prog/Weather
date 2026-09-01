import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchForecast } from '../api/weather'

const mountainDescriptions = {
  "peak-lenin": "Один из высочайших пиков Средней Азии. Популярная вершина для альпинизма.",
  "khan-tengri": "Вершина на границе Кыргызстана и Казахстана. Климат суровый, часто снег.",
  "peak-pobedy": "Самая высокая гора Кыргызстана! Вечный лёд и горные ветры.",
  "tian-shan": "Тянь-Шань - горная система. Умеренный климат, красивые пейзажи.",
  "ak-shiyrak": "Белые горы. Альпийские луга, источники воды.",
  "central-tian-shan": "Центральная часть хребта. Разнообразный ландшафт и природа."
}

export default function MountainCard({ mountain }){
  const [temp, setTemp] = useState(null)

  useEffect(()=>{
    let mounted = true
    fetchForecast(mountain.lat, mountain.lon).then(d=>{
      if (mounted) setTemp(d.current_weather?.temperature ?? null)
    }).catch(()=>{})
    return ()=> mounted = false
  },[mountain])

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
        <div style={{fontWeight:700,fontSize:'clamp(16px, 4vw, 18px)',color:'#667eea',marginBottom:8}}>{mountain.name}</div>
        <div style={{fontSize:'clamp(11px, 2.5vw, 12px)',color:'#764ba2',fontWeight:600,marginBottom:8}}>📏 Высота: {mountain.height}м</div>
        <div style={{fontSize:'clamp(12px, 3vw, 13px)',color:'#666',marginBottom:12,lineHeight:1.5}}>
          {mountainDescriptions[mountain.id] || 'Горная вершина Кыргызстана'}
        </div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{fontSize:'clamp(12px, 3vw, 14px)',color:'#666',opacity:0.8}}>Температура</div>
          <div style={{fontSize:'clamp(20px, 5vw, 24px)',fontWeight:700,color:'#764ba2'}}>{temp!==null? `${Math.round(temp)}°` : '—'}</div>
        </div>
      </div>
      <div style={{marginTop:16}}>
        <Link to={`/mountain/${mountain.id}`} style={{
          display:'inline-block',
          background:'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color:'#fff',
          padding:'clamp(8px, 2vw, 10px) 16px',
          borderRadius:6,
          fontWeight:600,
          fontSize:'clamp(12px, 3vw, 14px)',
          width:'100%',
          textAlign:'center'
        }}>
          Смотреть погоду →
        </Link>
      </div>
    </div>
  )
}
