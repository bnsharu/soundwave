'use client'

import { ChevronRight, Sparkles, TrendingUp, Clock } from 'lucide-react'
import { SongCard } from './song-card'

const trendingSongs = [
  { title: 'Electric Dreams', artist: 'Synthwave Master', likes: 2453, gradient: 'from-purple to-pink-500' },
  { title: 'Ocean Breeze', artist: 'Chill Vibes', likes: 1892, gradient: 'from-cyan to-blue-500' },
  { title: 'Neon Nights', artist: 'Future Bass', likes: 3201, gradient: 'from-purple/80 to-cyan/80', isNew: true },
  { title: 'Sunset Drive', artist: 'Lo-Fi Hip Hop', likes: 1654, gradient: 'from-orange-500 to-pink-500' },
  { title: 'Digital Love', artist: 'Electro Pop', likes: 2890, gradient: 'from-purple/60 to-indigo-500' },
]

const aiRecommended = [
  { title: 'Cosmic Journey', artist: 'Space Ambient', likes: 1234, gradient: 'from-indigo-500 to-purple' },
  { title: 'Midnight Rain', artist: 'Ambient Dreams', likes: 987, gradient: 'from-slate-500 to-cyan', isNew: true },
  { title: 'Solar Flare', artist: 'Electronic Beats', likes: 2341, gradient: 'from-orange-500 to-yellow-500' },
  { title: 'Crystal Waves', artist: 'Chillstep', likes: 1567, gradient: 'from-cyan to-teal-500' },
  { title: 'Aurora', artist: 'Nordic Ambient', likes: 2089, gradient: 'from-green-500 to-cyan' },
]

const recentlyUploaded = [
  { title: 'First Light', artist: 'Dawn Chorus', likes: 234, gradient: 'from-yellow-500 to-orange-500', isNew: true },
  { title: 'Urban Echo', artist: 'City Sounds', likes: 456, gradient: 'from-slate-500 to-purple' },
  { title: 'Dreamscape', artist: 'Ethereal', likes: 321, gradient: 'from-purple to-pink-500', isNew: true },
  { title: 'Velocity', artist: 'Speed Demon', likes: 567, gradient: 'from-red-500 to-orange-500' },
  { title: 'Tranquil', artist: 'Peace FM', likes: 189, gradient: 'from-teal-500 to-cyan' },
]

interface SongSectionProps {
  title: string
  icon: React.ReactNode
  songs: typeof trendingSongs
}

function SongSection({ title, icon, songs }: SongSectionProps) {
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple/20 to-cyan/20 text-cyan">
            {icon}
          </div>
          <h2 className="text-2xl font-bold text-foreground">{title}</h2>
        </div>
        <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
          View all
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {songs.map((song) => (
          <SongCard
            key={song.title}
            title={song.title}
            artist={song.artist}
            likes={song.likes}
            coverGradient={song.gradient}
            isNew={song.isNew}
          />
        ))}
      </div>
    </section>
  )
}

export function HomeContent() {
  return (
    <div className="space-y-12">
      <SongSection 
        title="Trending Now" 
        icon={<TrendingUp className="h-4 w-4" />}
        songs={trendingSongs}
      />
      <SongSection 
        title="AI Recommended For You" 
        icon={<Sparkles className="h-4 w-4" />}
        songs={aiRecommended}
      />
      <SongSection 
        title="Recently Uploaded" 
        icon={<Clock className="h-4 w-4" />}
        songs={recentlyUploaded}
      />
    </div>
  )
}
