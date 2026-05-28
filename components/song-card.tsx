'use client'

import { useState } from 'react'
import { Play, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SongCardProps {
  title: string
  artist: string
  likes: number
  coverGradient?: string
  isNew?: boolean
}

export function SongCard({ 
  title, 
  artist, 
  likes, 
  coverGradient = 'from-purple/60 to-cyan/60',
  isNew = false
}: SongCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  return (
    <div 
      className="group relative rounded-2xl glass border border-glass-border p-3 transition-all duration-300 hover:border-purple/30 hover:shadow-lg hover:shadow-purple/10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Cover Image */}
      <div className={cn(
        'relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br mb-3',
        coverGradient
      )}>
        {/* Abstract pattern */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-16 w-16 rounded-full bg-foreground/10 blur-xl" />
          <div className="absolute h-8 w-8 rounded-full bg-gradient-to-br from-purple to-cyan" />
        </div>

        {/* New badge */}
        {isNew && (
          <div className="absolute top-2 left-2 rounded-full bg-cyan/90 px-2 py-0.5 text-[10px] font-semibold text-background">
            NEW
          </div>
        )}

        {/* Play button overlay */}
        <div className={cn(
          'absolute inset-0 flex items-center justify-center bg-background/40 transition-opacity duration-200',
          isHovered ? 'opacity-100' : 'opacity-0'
        )}>
          <button className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple to-cyan text-foreground shadow-lg transition-transform hover:scale-110 active:scale-95">
            <Play className="h-5 w-5 ml-0.5" />
          </button>
        </div>
      </div>

      {/* Song Info */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-medium text-foreground truncate">{title}</h3>
          <p className="text-xs text-muted-foreground truncate">{artist}</p>
        </div>
        <button 
          onClick={(e) => {
            e.stopPropagation()
            setIsLiked(!isLiked)
          }}
          className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
        >
          <Heart className={cn(
            'h-4 w-4 transition-all',
            isLiked ? 'fill-cyan text-cyan' : ''
          )} />
          <span className="text-xs">{isLiked ? likes + 1 : likes}</span>
        </button>
      </div>
    </div>
  )
}
