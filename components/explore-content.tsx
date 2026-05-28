'use client'

import { useState } from 'react'
import { Search, Filter, Grid, List, Mic2, Music2, Radio, Headphones } from 'lucide-react'
import { SongCard } from './song-card'
import { cn } from '@/lib/utils'

const genres = [
  { name: 'Electronic', icon: Radio, count: 2453, gradient: 'from-purple to-cyan' },
  { name: 'Lo-Fi', icon: Headphones, count: 1892, gradient: 'from-cyan to-teal-500' },
  { name: 'Ambient', icon: Music2, count: 1234, gradient: 'from-indigo-500 to-purple' },
  { name: 'Hip Hop', icon: Mic2, count: 3201, gradient: 'from-orange-500 to-pink-500' },
]

const allSongs = [
  { title: 'Electric Dreams', artist: 'Synthwave Master', likes: 2453, gradient: 'from-purple to-pink-500' },
  { title: 'Ocean Breeze', artist: 'Chill Vibes', likes: 1892, gradient: 'from-cyan to-blue-500' },
  { title: 'Neon Nights', artist: 'Future Bass', likes: 3201, gradient: 'from-purple/80 to-cyan/80', isNew: true },
  { title: 'Sunset Drive', artist: 'Lo-Fi Hip Hop', likes: 1654, gradient: 'from-orange-500 to-pink-500' },
  { title: 'Digital Love', artist: 'Electro Pop', likes: 2890, gradient: 'from-purple/60 to-indigo-500' },
  { title: 'Cosmic Journey', artist: 'Space Ambient', likes: 1234, gradient: 'from-indigo-500 to-purple' },
  { title: 'Midnight Rain', artist: 'Ambient Dreams', likes: 987, gradient: 'from-slate-500 to-cyan', isNew: true },
  { title: 'Solar Flare', artist: 'Electronic Beats', likes: 2341, gradient: 'from-orange-500 to-yellow-500' },
  { title: 'Crystal Waves', artist: 'Chillstep', likes: 1567, gradient: 'from-cyan to-teal-500' },
  { title: 'Aurora', artist: 'Nordic Ambient', likes: 2089, gradient: 'from-green-500 to-cyan' },
  { title: 'Velocity', artist: 'Speed Demon', likes: 567, gradient: 'from-red-500 to-orange-500' },
  { title: 'Tranquil', artist: 'Peace FM', likes: 189, gradient: 'from-teal-500 to-cyan' },
]

const filters = ['All', 'Newest', 'Popular', 'AI Generated']

export function ExploreContent() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Explore</h1>
        <p className="text-muted-foreground">Discover new music from creators around the world</p>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search songs, artists, genres..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 pl-12 pr-4 rounded-xl glass border border-glass-border bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-purple/50 transition-colors"
          />
        </div>
        <div className="flex gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium transition-all',
                activeFilter === filter
                  ? 'bg-gradient-to-r from-purple to-cyan text-foreground'
                  : 'glass border border-glass-border text-muted-foreground hover:text-foreground hover:border-purple/30'
              )}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Genre Cards */}
      <section>
        <h2 className="text-2xl font-bold text-foreground mb-6">Browse by Genre</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {genres.map((genre) => (
            <button
              key={genre.name}
              className="group relative overflow-hidden rounded-2xl glass border border-glass-border p-6 text-left transition-all duration-300 hover:border-purple/30 hover:shadow-lg hover:shadow-purple/10"
            >
              <div className={cn(
                'absolute inset-0 bg-gradient-to-br opacity-10 group-hover:opacity-20 transition-opacity',
                genre.gradient
              )} />
              <div className="relative flex items-center justify-between">
                <div>
                  <genre.icon className="h-8 w-8 text-cyan mb-3" />
                  <h3 className="text-lg font-semibold text-foreground">{genre.name}</h3>
                  <p className="text-sm text-muted-foreground">{genre.count.toLocaleString()} tracks</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* All Songs Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground">All Tracks</h2>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg glass border border-glass-border text-cyan">
              <Grid className="h-5 w-5" />
            </button>
            <button className="p-2 rounded-lg glass border border-glass-border text-muted-foreground hover:text-foreground transition-colors">
              <List className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {allSongs.map((song) => (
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
    </div>
  )
}
