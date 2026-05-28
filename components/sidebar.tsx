'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Home, 
  Compass, 
  Upload, 
  ListMusic, 
  Heart, 
  User,
  AudioWaveform
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: Compass, label: 'Explore', href: '/explore' },
  { icon: Upload, label: 'Upload', href: '/upload' },
  { icon: ListMusic, label: 'Playlists', href: '/playlists' },
  { icon: Heart, label: 'Liked Songs', href: '/liked' },
  { icon: User, label: 'Profile', href: '/profile' },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 glass border-r border-glass-border flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple to-cyan">
          <AudioWaveform className="h-5 w-5 text-foreground" />
        </div>
        <span className="text-xl font-bold gradient-text">SoundWave</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-gradient-to-r from-purple/20 to-cyan/10 text-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )}
                >
                  <item.icon className={cn(
                    'h-5 w-5 transition-colors',
                    isActive ? 'text-cyan' : ''
                  )} />
                  {item.label}
                  {isActive && (
                    <div className="ml-auto h-1.5 w-1.5 rounded-full bg-cyan" />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-glass-border">
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-muted-foreground mb-2">Upgrade to Premium</p>
          <p className="text-sm font-medium text-foreground mb-3">Unlock AI features</p>
          <button className="w-full rounded-lg bg-gradient-to-r from-purple to-cyan py-2 text-sm font-medium text-foreground transition-opacity hover:opacity-90">
            Upgrade
          </button>
        </div>
      </div>
    </aside>
  )
}
