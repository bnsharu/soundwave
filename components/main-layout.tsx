import { Sidebar } from '@/components/sidebar'
import { SearchBar } from '@/components/search-bar'
import { MusicPlayer } from '@/components/music-player'

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <SearchBar />
      <main className="ml-64 pt-20 pb-28 px-6">
        {children}
      </main>
      <MusicPlayer />
    </div>
  )
}
