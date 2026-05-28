'use client'

import { Search, Bell, Settings } from 'lucide-react'
import { useState } from 'react'

export function SearchBar() {
  const [searchValue, setSearchValue] = useState('')

  return (
    <header className="fixed left-64 right-0 top-0 z-30 flex items-center justify-between gap-4 glass border-b border-glass-border px-6 py-4">
      {/* Search Input */}
      <div className="relative flex-1 max-w-xl">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search songs, artists, or playlists..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="w-full rounded-xl bg-muted/50 border border-glass-border py-3 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple/50 transition-all"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button className="relative rounded-xl p-3 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-cyan" />
        </button>
        <button className="rounded-xl p-3 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <Settings className="h-5 w-5" />
        </button>
        <div className="ml-2 flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple to-cyan" />
          <div className="hidden md:block">
            <p className="text-sm font-medium text-foreground">Alex Johnson</p>
            <p className="text-xs text-muted-foreground">Premium</p>
          </div>
        </div>
      </div>
    </header>
  )
}
