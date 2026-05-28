'use client'

import { useState } from 'react'
import { Plus, Play, MoreHorizontal, Music2, Clock, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

const playlists = [
  {
    id: 1,
    name: 'Late Night Coding',
    songCount: 24,
    duration: '1h 42m',
    gradient: 'from-purple to-indigo-500',
    songs: [
      { title: 'Focus Mode', artist: 'Code Beats', duration: '3:24' },
      { title: 'Binary Dreams', artist: 'Tech Ambient', duration: '4:12' },
      { title: 'Debug Session', artist: 'Lo-Fi Dev', duration: '2:58' },
    ]
  },
  {
    id: 2,
    name: 'Morning Energy',
    songCount: 18,
    duration: '1h 15m',
    gradient: 'from-orange-500 to-yellow-500',
    songs: [
      { title: 'Rise Up', artist: 'Morning Vibes', duration: '3:45' },
      { title: 'New Day', artist: 'Sunrise Sound', duration: '4:02' },
      { title: 'Wake Up Call', artist: 'Energy FM', duration: '3:18' },
    ]
  },
  {
    id: 3,
    name: 'Chill Vibes',
    songCount: 32,
    duration: '2h 08m',
    gradient: 'from-cyan to-teal-500',
    songs: [
      { title: 'Ocean Waves', artist: 'Beach House', duration: '5:12' },
      { title: 'Floating', artist: 'Cloud Nine', duration: '4:33' },
      { title: 'Peaceful Mind', artist: 'Zen Master', duration: '6:01' },
    ]
  },
  {
    id: 4,
    name: 'Workout Mix',
    songCount: 28,
    duration: '1h 52m',
    gradient: 'from-red-500 to-orange-500',
    songs: [
      { title: 'Push It', artist: 'Gym Beats', duration: '3:02' },
      { title: 'No Limits', artist: 'Power Up', duration: '2:45' },
      { title: 'Beast Mode', artist: 'Fitness FM', duration: '3:28' },
    ]
  },
]

export function PlaylistsContent() {
  const [selectedPlaylist, setSelectedPlaylist] = useState(playlists[0])

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Your Playlists</h1>
          <p className="text-muted-foreground">{playlists.length} playlists created</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple to-cyan text-foreground font-medium transition-all hover:shadow-lg hover:shadow-purple/25 active:scale-95">
          <Plus className="h-5 w-5" />
          Create Playlist
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Playlist Grid */}
        <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-2 gap-4">
          {playlists.map((playlist) => (
            <button
              key={playlist.id}
              onClick={() => setSelectedPlaylist(playlist)}
              className={cn(
                'group relative overflow-hidden rounded-2xl glass border p-5 text-left transition-all duration-300 hover:shadow-lg hover:shadow-purple/10',
                selectedPlaylist.id === playlist.id
                  ? 'border-purple/50'
                  : 'border-glass-border hover:border-purple/30'
              )}
            >
              {/* Gradient Background */}
              <div className={cn(
                'absolute top-0 left-0 right-0 h-24 bg-gradient-to-br opacity-20',
                playlist.gradient
              )} />
              
              <div className="relative">
                {/* Cover Grid */}
                <div className={cn(
                  'h-24 w-24 rounded-xl bg-gradient-to-br mb-4 flex items-center justify-center',
                  playlist.gradient
                )}>
                  <Music2 className="h-10 w-10 text-foreground/80" />
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-1 truncate">{playlist.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {playlist.songCount} songs · {playlist.duration}
                </p>

                {/* Play Button Overlay */}
                <div className={cn(
                  'absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-purple to-cyan text-foreground shadow-lg transition-all',
                  'opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0'
                )}>
                  <Play className="h-4 w-4 ml-0.5" />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Selected Playlist Details */}
        <div className="glass border border-glass-border rounded-2xl p-6">
          <div className={cn(
            'h-32 w-full rounded-xl bg-gradient-to-br mb-6 flex items-center justify-center',
            selectedPlaylist.gradient
          )}>
            <Music2 className="h-16 w-16 text-foreground/80" />
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-1">{selectedPlaylist.name}</h2>
          <p className="text-muted-foreground mb-6">
            {selectedPlaylist.songCount} songs · {selectedPlaylist.duration}
          </p>

          <button className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple to-cyan text-foreground font-medium transition-all hover:shadow-lg hover:shadow-purple/25 active:scale-95 mb-6">
            <Play className="h-5 w-5" />
            Play All
          </button>

          {/* Song List Preview */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Preview</h3>
            {selectedPlaylist.songs.map((song, index) => (
              <div
                key={song.title}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-foreground/5 transition-colors group"
              >
                <span className="text-sm text-muted-foreground w-4">{index + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{song.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
                </div>
                <span className="text-xs text-muted-foreground">{song.duration}</span>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
