import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Player from './pages/Player'
import NavBar from './components/NavBar'

export default function App(){
  return (
    <div className="min-h-screen bg-[#0b0f14] text-white">
      <NavBar />
      <main className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/anime/:slug/ep/:ep" element={<Player />} />
        </Routes>
      </main>
    </div>
  )
}
