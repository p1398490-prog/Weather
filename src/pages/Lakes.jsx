import React, { useState } from 'react'
import lakes from '../data/lakes.json'
import Search from '../components/Search'
import LakeCard from '../components/LakeCard'

export default function Lakes(){
  const [query, setQuery] = useState('')
  const filtered = lakes.filter(l => l.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <div style={{color:'#fff',paddingLeft:20,paddingRight:20}}>
      <h2 style={{fontSize:'clamp(24px, 6vw, 32px)',marginBottom:20}}>💧 Озера Кыргызстана</h2>
      <Search value={query} onChange={setQuery} placeholder="Поиск озера" />
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(clamp(160px, 40vw, 240px),1fr))',gap:20,marginTop:24,gridAutoRows:'1fr',justifyContent:'center',width:'100%',maxWidth:'100%'}}>
        {filtered.length > 0 ? filtered.map(l=> <LakeCard key={l.id} lake={l} />) : <div style={{gridColumn:'1 / -1',textAlign:'center',padding:40}}>Ничего не найдено</div>}
      </div>
    </div>
  )
}
