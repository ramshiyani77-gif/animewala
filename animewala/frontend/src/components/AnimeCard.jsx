import React from 'react'
import { Link } from 'react-router-dom'

export default function AnimeCard({ anime }){
  const slug = anime.slug
  const ep = anime.episodes?.[0]?.ep || 1
  return (
    <Link to={`/anime/${slug}/ep/${ep}`} className="rounded overflow-hidden transform hover:-translate-y-1 transition shadow-lg">
      <div className="relative">
        <img src={anime.thumbnails || 'https://via.placeholder.com/300'} alt={anime.title} className="w-full h-44 object-cover" />
        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 text-sm">{anime.title}</div>
      </div>
    </Link>
  )
}
