import React, { useState } from 'react'
import regions from '../data/regions.json'
import Search from '../components/Search'
import RegionCard from '../components/RegionCard'

export default function Regions(){
  const [query, setQuery] = useState('')
  const filtered = regions.filter(r => r.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <div style={{color:'#fff',paddingLeft:20,paddingRight:20}}>
      <h2 style={{fontSize:'clamp(24px, 6vw, 32px)',marginBottom:20}}>📍 Области и города</h2>
      <Search value={query} onChange={setQuery} placeholder="Поиск области" />
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(clamp(160px, 40vw, 240px),1fr))',gap:20,marginTop:24,gridAutoRows:'1fr',justifyContent:'center',width:'100%',maxWidth:'100%'}}>        <div style={{
          background:'linear-gradient(135deg, #fff 0%, #f5f7ff 100%)',
          border:'none',
          padding:20,
          borderRadius:12,
          boxShadow:'0 4px 15px rgba(0,0,0,0.1)',
          display:'flex',
          flexDirection:'column',
          justifyContent:'space-between'
        }}>
          <div>
            <div style={{fontWeight:700,fontSize:'clamp(16px, 4vw, 18px)',color:'#667eea',marginBottom:12}}>☀️ О погоде в августе</div>
            <div style={{fontSize:'clamp(12px, 3vw, 14px)',color:'#333',lineHeight:1.6}}>
              <p style={{margin:'0 0 8px 0'}}>В августе в Кыргызстане <strong>жарко и сухо</strong>. Температура днём доходит до 30-35°C.</p>
              <p style={{margin:'0 0 8px 0'}}>Частые <strong>облачные дни</strong>, особенно в горах. Возможны дожди в отдельных регионах.</p>
              <p style={{margin:'0'}}>Пейте <strong>много воды</strong> 💧 — очень важно при таких температурах!</p>
            </div>
          </div>
        </div>        {filtered.length > 0 ? filtered.map(r=> <RegionCard key={r.id} region={r} />) : <div style={{gridColumn:'1 / -1',textAlign:'center',padding:40}}>Ничего не найдено</div>}
      </div>
    </div>
  )
}
