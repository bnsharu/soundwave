'use client'

import { useState, useEffect } from 'react'
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  Repeat,
  Shuffle,
  Heart
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(35)
  const [volume, setVolume] = useState(70)
  const [isMuted, setIsMuted] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  // Animated waveform bars
  const [waveformHeights, setWaveformHeights] = useState<number[]>(
    Array(20).fill(0).map(() => Math.random() * 100)
  )

  useEffect(() => {
    if (!isPlaying) return
    
    const interval = setInterval(() => {
      setWaveformHeights(
        Array(20).fill(0).map(() => 20 + Math.random() * 80)
      )
    }, 150)

    return () => clearInterval(interval)
  }, [isPlaying])

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-glass-border">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Current Song Info */}
        <div className="flex items-center gap-4 w-72">
          <div className="relative h-14 w-14 rounded-lg overflow-hidden flex-shrink-0 bg-gradient-to-br from-purple/30 to-cyan/30">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple to-cyan" />
            </div>
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-medium text-foreground truncate">Midnight Dreams</h4>
            <p className="text-xs text-muted-foreground truncate">Neon Pulse</p>
          </div>
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className="ml-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Heart className={cn(
              'h-5 w-5 transition-all',
              isLiked ? 'fill-cyan text-cyan' : ''
            )} />
          </button>
        </div>

        {/* Player Controls */}
        <div className="flex flex-col items-center gap-2 flex-1 max-w-2xl">
          <div className="flex items-center gap-4">
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Shuffle className="h-4 w-4" />
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <SkipBack className="h-5 w-5" />
            </button>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-purple to-cyan text-foreground transition-transform hover:scale-105 active:scale-95"
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <SkipForward className="h-5 w-5" />
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Repeat className="h-4 w-4" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="flex w-full items-center gap-2">
            <span className="text-xs text-muted-foreground w-10 text-right">1:23</span>
            <div className="relative flex-1 h-1 rounded-full bg-muted group cursor-pointer">
              <div 
                className="absolute h-full rounded-full bg-gradient-to-r from-purple to-cyan"
                style={{ width: `${progress}%` }}
              />
              <div 
                className="absolute h-3 w-3 -top-1 rounded-full bg-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ left: `calc(${progress}% - 6px)` }}
              />
            </div>
            <span className="text-xs text-muted-foreground w-10">3:45</span>
          </div>
        </div>

        {/* Waveform & Volume */}
        <div className="flex items-center gap-4 w-72 justify-end">
          {/* Waveform Visualization */}
          <div className="hidden lg:flex items-end gap-0.5 h-8">
            {waveformHeights.slice(0, 12).map((height, i) => (
              <div
                key={i}
                className="w-1 rounded-full bg-gradient-to-t from-purple to-cyan transition-all duration-150"
                style={{ 
                  height: isPlaying ? `${height}%` : '20%',
                  opacity: 0.5 + (i / 24)
                }}
              />
            ))}
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
            <div className="relative w-24 h-1 rounded-full bg-muted group cursor-pointer">
              <div 
                className="absolute h-full rounded-full bg-gradient-to-r from-purple to-cyan"
                style={{ width: isMuted ? '0%' : `${volume}%` }}
              />
              <div 
                className="absolute h-3 w-3 -top-1 rounded-full bg-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ left: `calc(${isMuted ? 0 : volume}% - 6px)` }}
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
