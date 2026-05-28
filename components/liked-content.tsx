'use client'

import { useState } from 'react'
import { Heart, Play, Pause, MoreHorizontal, Shuffle, Clock, Download } from 'lucide-react'
import { cn } from '@/lib/utils'

const likedSongs = [
  { id: 1, title: 'Electric Dreams', artist: 'Synthwave Master', album: 'Neon City', duration: '3:42', gradient: 'from-purple to-pink-500', addedDate: '2 days ago' },
  { id: 2, title: 'Ocean Breeze', artist: 'Chill Vibes', album: 'Summer Waves', duration: '4:15', gradient: 'from-cyan to-blue-500', addedDate: '3 days ago' },
  { id: 3, title: 'Neon Nights', artist: 'Future Bass', album: 'City Lights', duration: '3:28', gradient: 'from-purple/80 to-cyan/80', addedDate: '1 week ago' },
  { id: 4, title: 'Sunset Drive', artist: 'Lo-Fi Hip Hop', album: 'Golden Hour', duration: '3:55', gradient: 'from-orange-500 to-pink-500', addedDate: '1 week ago' },
  { id: 5, title: 'Digital Love', artist: 'Electro Pop', album: 'Pixel Hearts', duration: '4:02', gradient: 'from-purple/60 to-indigo-500', addedDate: '2 weeks ago' },
  { id: 6, title: 'Cosmic Journey', artist: 'Space Ambient', album: 'Galaxies', duration: '5:18', gradient: 'from-indigo-500 to-purple', addedDate: '2 weeks ago' },
  { id: 7, title: 'Midnight Rain', artist: 'Ambient Dreams', album: 'Nocturne', duration: '4:45', gradient: 'from-slate-500 to-cyan', addedDate: '3 weeks ago' },
  { id: 8, title: 'Solar Flare', artist: 'Electronic Beats', album: 'Supernova', duration: '3:32', gradient: 'from-orange-500 to-yellow-500', addedDate: '1 month ago' },
]

export function LikedContent() {
  const [playingId, setPlayingId] = useState<number | null>(null)
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const totalDuration = '32 min 17 sec'

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row gap-6 items-start md:items-end">
        {/* Liked Songs Cover */}
        <div className="h-48 w-48 rounded-2xl bg-gradient-to-br from-purple via-pink-500 to-cyan flex items-center justify-center shadow-2xl shadow-purple/25">
          <Heart className="h-20 w-20 text-foreground fill-foreground" />
        </div>
        
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground mb-2">Playlist</p>
          <h1 className="text-5xl font-bold text-foreground mb-4">Liked Songs</h1>
          <p className="text-muted-foreground">
            {likedSongs.length} songs · {totalDuration}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        <button className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-purple to-cyan text-foreground shadow-lg transition-all hover:scale-105 hover:shadow-purple/25 active:scale-95">
          <Play className="h-6 w-6 ml-1" />
        </button>
        <button className="flex items-center gap-2 px-5 py-3 rounded-xl glass border border-glass-border text-muted-foreground hover:text-foreground hover:border-purple/30 transition-all">
          <Shuffle className="h-5 w-5" />
          Shuffle
        </button>
        <button className="flex items-center gap-2 px-5 py-3 rounded-xl glass border border-glass-border text-muted-foreground hover:text-foreground hover:border-purple/30 transition-all">
          <Download className="h-5 w-5" />
          Download
        </button>
      </div>

      {/* Songs Table */}
      <div className="glass border border-glass-border rounded-2xl overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-[auto_1fr_1fr_auto_auto] gap-4 px-6 py-4 border-b border-glass-border text-sm text-muted-foreground">
          <span className="w-10">#</span>
          <span>Title</span>
          <span className="hidden md:block">Album</span>
          <span className="hidden md:block">Added</span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
          </span>
        </div>

        {/* Song Rows */}
        <div className="divide-y divide-glass-border">
          {likedSongs.map((song, index) => (
            <div
              key={song.id}
              className="grid grid-cols-[auto_1fr_1fr_auto_auto] gap-4 px-6 py-3 items-center hover:bg-foreground/5 transition-colors group"
              onMouseEnter={() => setHoveredId(song.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Number / Play Button */}
              <div className="w-10 flex items-center justify-center">
                {hoveredId === song.id || playingId === song.id ? (
                  <button
                    onClick={() => setPlayingId(playingId === song.id ? null : song.id)}
                    className="text-foreground"
                  >
                    {playingId === song.id ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </button>
                ) : (
                  <span className={cn(
                    'text-sm',
                    playingId === song.id ? 'text-cyan' : 'text-muted-foreground'
                  )}>
                    {index + 1}
                  </span>
                )}
              </div>

              {/* Title & Artist */}
              <div className="flex items-center gap-3 min-w-0">
                <div className={cn(
                  'h-10 w-10 rounded-lg bg-gradient-to-br flex-shrink-0',
                  song.gradient
                )} />
                <div className="min-w-0">
                  <p className={cn(
                    'text-sm font-medium truncate',
                    playingId === song.id ? 'text-cyan' : 'text-foreground'
                  )}>
                    {song.title}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
                </div>
              </div>

              {/* Album */}
              <span className="text-sm text-muted-foreground truncate hidden md:block">
                {song.album}
              </span>

              {/* Added Date */}
              <span className="text-sm text-muted-foreground hidden md:block">
                {song.addedDate}
              </span>

              {/* Duration & Actions */}
              <div className="flex items-center gap-3">
                <Heart className="h-4 w-4 text-cyan fill-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="text-sm text-muted-foreground w-10">{song.duration}</span>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
