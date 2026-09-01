import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Nav(){
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '12px 16px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{display:'flex',gap:16,alignItems:'center',justifyContent:'space-between'}}>
        <Link to="/" style={{fontWeight:700,color:'#fff',fontSize:'clamp(18px, 5vw, 28px)'}}>🌤️ KG Weather</Link>
        
        {/* Мобильное меню */}
        <button onClick={()=>setMobileMenuOpen(!mobileMenuOpen)} style={{
          display:'none',
          background:'rgba(255,255,255,0.2)',
          border:'none',
          color:'#fff',
          fontSize:24,
          cursor:'pointer',
          padding:'8px 12px',
          borderRadius:6
        }} id="menuBtn">☰</button>
        
        {/* Навигационные кнопки */}
        <div style={{
          display:'flex',
          gap:16,
          alignItems:'center'
        }} id="navLinks">
          <Link to="/regions" style={{color:'#fff',fontWeight:500,fontSize:'clamp(14px, 3vw, 16px)'}}>Области</Link>
          <Link to="/mountains" style={{color:'#fff',fontWeight:500,fontSize:'clamp(14px, 3vw, 16px)'}}>Горы</Link>
          <Link to="/lakes" style={{color:'#fff',fontWeight:500,fontSize:'clamp(14px, 3vw, 16px)'}}>Озера</Link>
          <div style={{
            width:40,
            height:40,
            borderRadius:'50%',
            background:'rgba(255,255,255,0.2)',
            display:'flex',
            alignItems:'center',
            justifyContent:'center',
            fontSize:24,
            cursor:'pointer',
            boxShadow:'0 2px 8px rgba(0,0,0,0.2)',
            border:'2px solid #fff'
          }}>
            ☀️
          </div>
        </div>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          #menuBtn {
            display: flex !important;
          }
          
          #navLinks {
            display: ${mobileMenuOpen ? 'flex' : 'none'} !important;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 16px;
            gap: 12px;
            width: 100%;
            border-top: 1px solid rgba(255,255,255,0.2);
          }
          
          #navLinks a {
            display: block;
            padding: 10px;
            color: #fff !important;
          }
        }
      `}</style>
    </nav>
  )
}
