import React, { useState } from 'react'
import mountains from '../data/mountains.json'
import Search from '../components/Search'
import MountainCard from '../components/MountainCard'

export default function Mountains(){
  const [query, setQuery] = useState('')
  const filtered = mountains.filter(m => m.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <div style={{color:'#fff',paddingLeft:20,paddingRight:20}}>
      <h2 style={{fontSize:'clamp(24px, 6vw, 32px)',marginBottom:20}}>⛰️ Горы Кыргызстана</h2>
      <Search value={query} onChange={setQuery} placeholder="Поиск горы" />
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(clamp(160px, 40vw, 240px),1fr))',gap:20,marginTop:24,gridAutoRows:'1fr',justifyContent:'center',width:'100%',maxWidth:'100%'}}>
        {filtered.length > 0 ? filtered.map(m=> <MountainCard key={m.id} mountain={m} />) : <div style={{gridColumn:'1 / -1',textAlign:'center',padding:40}}>Ничего не найдено</div>}
      </div>
    </div>
  )
}
