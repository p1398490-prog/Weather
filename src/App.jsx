import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/Home'
import Regions from './pages/Regions'
import Region from './pages/Region'
import Mountains from './pages/Mountains'
import Mountain from './pages/Mountain'
import Lakes from './pages/Lakes'
import Lake from './pages/Lake'

export default function App() {
  return (
    <div style={{display:'flex',flexDirection:'column',minHeight:'100vh',width:'100%'}}>
      <Nav />
      <main style={{padding:'40px 0',flex:1,width:'100%'}}>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/regions" element={<Regions/>} />
          <Route path="/region/:id" element={<Region/>} />
          <Route path="/mountains" element={<Mountains/>} />
          <Route path="/mountain/:id" element={<Mountain/>} />
          <Route path="/lakes" element={<Lakes/>} />
          <Route path="/lake/:id" element={<Lake/>} />
        </Routes>
      </main>
    </div>
  )
}
