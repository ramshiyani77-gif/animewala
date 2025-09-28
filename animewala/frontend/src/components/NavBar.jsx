import React, {useState} from 'react'
import { Link } from 'react-router-dom'
import RequestModal from './RequestModal'

export default function NavBar(){
  const [open, setOpen] = useState(false)
  return (
    <nav className="bg-gradient-to-r from-[#071124] to-[#071022] p-4 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-wider">AnimeWala</Link>
        <div className="hidden md:flex gap-4 items-center">
          <Link className="hover:scale-105 transition" to="/">Home</Link>
          <Link className="hover:scale-105 transition" to="/?filter=popular">Popular</Link>
          <Link className="hover:scale-105 transition" to="/?view=genres">Genres</Link>
          <button onClick={()=>setOpen(true)} className="bg-[#0ff] text-black px-3 py-1 rounded hover:brightness-90">Request</button>
          <Link className="hover:scale-105 transition" to="/profile">Profile</Link>
        </div>
        <div className="md:hidden">{/* mobile - omitted for brevity */}</div>
      </div>
      <RequestModal open={open} onClose={()=>setOpen(false)} />
    </nav>
  )
}
