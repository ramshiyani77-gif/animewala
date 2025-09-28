import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

export default function Player(){
  const { slug, ep } = useParams()
  const [anime,setAnime] = useState(null)
  const [current, setCurrent] = useState(null)

  useEffect(()=>{ fetchAnime() },[slug, ep])
  const fetchAnime = async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/anime/${slug}`)
    setAnime(res.data)
    const e = res.data.episodes.find(x=>String(x.ep)===String(ep)) || res.data.episodes[0]
    setCurrent(e)
  }

  if(!anime) return <div>Loading...</div>
  return (
    <div className="md:flex gap-6">
      <div className="flex-1">
        <div className="bg-black rounded p-2">
          <video controls className="w-full rounded bg-black">
            {current?.sources?.map(s => (
              <source key={s.quality} src={s.url} data-quality={s.quality} />
            ))}
            Your browser does not support the video tag.
          </video>
          <div className="flex gap-2 mt-2">
            <Link to={`/anime/${slug}/ep/${Number(ep)-1}`} className="px-3 py-1 border rounded">Previous</Link>
            <Link to={`/anime/${slug}/ep/${Number(ep)+1}`} className="px-3 py-1 border rounded">Next</Link>
          </div>
        </div>
      </div>
      <aside className="w-full md:w-80 mt-4 md:mt-0">
        <h4 className="mb-2">Episodes</h4>
        <div className="space-y-1 max-h-[60vh] overflow-auto">
          {anime.episodes.map(e => (
            <Link key={e.ep} to={`/anime/${slug}/ep/${e.ep}`} className={`block p-2 rounded ${String(e.ep)===String(ep)?'bg-[#091a2b]':''}`}>Ep {e.ep} - {e.title}</Link>
          ))}
        </div>
      </aside>
    </div>
  )
}
