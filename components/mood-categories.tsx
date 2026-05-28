'use client'

import { cn } from '@/lib/utils'

const moods = [
  { name: 'Energetic', emoji: '⚡', gradient: 'from-orange-500/30 to-yellow-500/30', border: 'hover:border-orange-500/50' },
  { name: 'Chill', emoji: '🌊', gradient: 'from-cyan/30 to-blue-500/30', border: 'hover:border-cyan/50' },
  { name: 'Focus', emoji: '🎯', gradient: 'from-purple/30 to-indigo-500/30', border: 'hover:border-purple/50' },
  { name: 'Happy', emoji: '☀️', gradient: 'from-yellow-500/30 to-orange-500/30', border: 'hover:border-yellow-500/50' },
  { name: 'Melancholic', emoji: '🌙', gradient: 'from-slate-500/30 to-purple/30', border: 'hover:border-slate-400/50' },
  { name: 'Romantic', emoji: '💫', gradient: 'from-pink-500/30 to-rose-500/30', border: 'hover:border-pink-500/50' },
]

export function MoodCategories() {
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Browse by Mood</h2>
        <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
          View all
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {moods.map((mood) => (
          <button
            key={mood.name}
            className={cn(
              'group relative overflow-hidden rounded-2xl glass border border-glass-border p-6 text-center transition-all duration-300',
              mood.border
            )}
          >
            <div className={cn(
              'absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300',
              mood.gradient
            )} />
            <div className="relative">
              <span className="text-3xl mb-2 block">{mood.emoji}</span>
              <span className="text-sm font-medium text-foreground">{mood.name}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
