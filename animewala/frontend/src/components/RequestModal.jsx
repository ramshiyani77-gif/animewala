import React, { useState } from 'react'
import axios from 'axios'

export default function RequestModal({ open, onClose }){
  const [form,setForm] = useState({ name:'', email:'', animeTitle:'', notes:'' })
  const [msg, setMsg] = useState('')
  if (!open) return null
  const submit = async e => {
    e.preventDefault()
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/requests`, {
        name: form.name, email: form.email, animeTitle: form.animeTitle, notes: form.notes
      })
      setMsg(res.data.message)
      setForm({ name:'', email:'', animeTitle:'', notes:''})
    } catch (err) {
      setMsg('Error submitting')
    }
  }
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center">
      <div className="bg-[#071124] p-6 rounded-lg w-full max-w-md">
        <h3 className="text-xl mb-2">Request Anime</h3>
        {msg ? <div className="bg-green-600 p-2 rounded mb-2">{msg}</div> : null}
        <form onSubmit={submit} className="space-y-3">
          <input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name" className="w-full p-2 rounded bg-[#0b1220]" />
          <input required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" className="w-full p-2 rounded bg-[#0b1220]" />
          <input required value={form.animeTitle} onChange={e=>setForm({...form,animeTitle:e.target.value})} placeholder="Anime Title Request" className="w-full p-2 rounded bg-[#0b1220]" />
          <textarea value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Extra Notes" className="w-full p-2 rounded bg-[#0b1220]" />
          <div className="flex justify-between items-center">
            <button type="submit" className="px-4 py-2 bg-[#0ff] text-black rounded">Submit</button>
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Close</button>
          </div>
        </form>
      </div>
    </div>
  )
}
