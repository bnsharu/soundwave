'use client'

import { Play, Sparkles } from 'lucide-react'

export function HeroBanner() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple/20 via-background to-cyan/20 border border-glass-border">
      {/* Background effects */}
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-purple/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-cyan/20 blur-3xl" />
      
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 p-8 md:p-12">
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-purple/20 px-4 py-1.5 text-sm text-purple mb-4">
            <Sparkles className="h-4 w-4" />
            AI-Powered Discovery
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Discover Music</span>
            <br />
            <span className="text-foreground">That Moves You</span>
          </h1>
          <p className="text-muted-foreground text-lg mb-6 max-w-md">
            Let AI curate the perfect soundtrack for your mood. Share, discover, and connect through music.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple to-cyan px-6 py-3 font-medium text-foreground transition-transform hover:scale-105 active:scale-95">
              <Play className="h-5 w-5" />
              Start Listening
            </button>
            <button className="rounded-xl border border-glass-border px-6 py-3 font-medium text-foreground transition-colors hover:bg-muted">
              Explore Genres
            </button>
          </div>
        </div>

        {/* Featured artwork */}
        <div className="relative">
          <div className="relative h-64 w-64 md:h-80 md:w-80">
            {/* Floating album covers */}
            <div className="absolute top-0 left-0 h-32 w-32 rounded-2xl bg-gradient-to-br from-purple to-purple/50 shadow-xl shadow-purple/20 animate-pulse" style={{ animationDuration: '3s' }} />
            <div className="absolute top-8 right-0 h-28 w-28 rounded-2xl bg-gradient-to-br from-cyan to-cyan/50 shadow-xl shadow-cyan/20 animate-pulse" style={{ animationDuration: '4s', animationDelay: '1s' }} />
            <div className="absolute bottom-0 left-8 h-36 w-36 rounded-2xl bg-gradient-to-br from-purple/80 to-cyan/80 shadow-xl shadow-purple/20 animate-pulse" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }} />
            <div className="absolute bottom-4 right-4 h-24 w-24 rounded-2xl bg-gradient-to-br from-cyan/60 to-purple/60 shadow-xl shadow-cyan/20 animate-pulse" style={{ animationDuration: '4.5s', animationDelay: '1.5s' }} />
          </div>
        </div>
      </div>
    </div>
  )
}
