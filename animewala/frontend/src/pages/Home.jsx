import React, { useEffect, useState } from 'react'
import axios from 'axios'
import AnimeCard from '../components/AnimeCard'

export default function Home(){
  const [list,setList] = useState([])
  const [q,setQ] = useState('')
  useEffect(()=>{ fetchList() },[])
  const fetchList = async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/anime`)
    setList(res.data)
  }
  const instantSearch = async v => {
    setQ(v)
    const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/anime`, { params: { q: v, limit: 12 }})
    setList(res.data)
  }
  return (
    <div>
      <div className="mb-4 flex gap-2">
        <input value={q} onChange={e=>instantSearch(e.target.value)} placeholder="Search..." className="p-2 rounded bg-[#061018] w-full" />
        <button className="px-3 py-2 bg-[#0ff] text-black rounded">Search</button>
      </div>
      <h2 className="text-lg mb-2">Popular</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {list.map(a => <AnimeCard key={a._id} anime={a} />)}
      </div>
    </div>
  )
}
