import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div style={{textAlign:'center',color:'#fff',paddingTop:'clamp(30px, 10vh, 60px)',paddingLeft:20,paddingRight:20}}>
      <h1 style={{fontSize:'clamp(32px, 8vw, 48px)',margin:'20px 0',textShadow:'0 2px 10px rgba(0,0,0,0.2)'}}>🌍 Погода Кыргызстана</h1>
      <p style={{fontSize:'clamp(16px, 4vw, 18px)',marginBottom:30,opacity:0.95}}>Получите актуальные прогнозы погоды для всех областей и городов</p>
      <Link to="/regions" style={{
        display:'inline-block',
        background:'#fff',
        color:'#667eea',
        padding:'14px 32px',
        borderRadius:8,
        fontWeight:700,
        fontSize:'clamp(14px, 3vw, 16px)',
        boxShadow:'0 4px 15px rgba(0,0,0,0.2)',
        transition:'transform 0.2s ease'
      }} onMouseEnter={e=>e.target.style.transform='scale(1.05)'} onMouseLeave={e=>e.target.style.transform='scale(1)'}>
        Смотреть области →
      </Link>
    </div>
  )
}
