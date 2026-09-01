import React from 'react'

export default function Search({value,onChange,placeholder}){
  return (
    <input
      value={value}
      onChange={e=>onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        padding:'12px 16px',
        width:'100%',
        maxWidth:500,
        borderRadius:8,
        border:'2px solid rgba(255,255,255,0.3)',
        background:'rgba(255,255,255,0.9)',
        fontSize:'clamp(14px, 3vw, 16px)',
        outline:'none',
        transition:'all 0.3s ease',
        boxShadow:'0 2px 8px rgba(0,0,0,0.1)'
      }}
      onFocus={e=>{
        e.target.style.border='2px solid #667eea';
        e.target.style.boxShadow='0 4px 15px rgba(102,126,234,0.3)';
      }}
      onBlur={e=>{
        e.target.style.border='2px solid rgba(255,255,255,0.3)';
        e.target.style.boxShadow='0 2px 8px rgba(0,0,0,0.1)';
      }}
    />
  )
}
