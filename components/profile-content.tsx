'use client'

import { useState } from 'react'
import { Settings, Edit2, Share2, Music2, Heart, ListMusic, Clock, Users, Play } from 'lucide-react'
import { SongCard } from './song-card'
import { cn } from '@/lib/utils'

const userStats = {
  uploads: 24,
  followers: 1247,
  following: 89,
  totalPlays: 45600,
}

const userSongs = [
  { title: 'Midnight Dreams', artist: 'You', likes: 234, gradient: 'from-purple to-cyan', isNew: true },
  { title: 'City Lights', artist: 'You', likes: 189, gradient: 'from-orange-500 to-pink-500' },
  { title: 'Stargazer', artist: 'You', likes: 456, gradient: 'from-indigo-500 to-purple' },
  { title: 'Rainy Days', artist: 'You', likes: 321, gradient: 'from-cyan to-teal-500' },
]

const recentActivity = [
  { type: 'upload', title: 'Midnight Dreams', time: '2 hours ago' },
  { type: 'like', title: 'Electric Dreams by Synthwave Master', time: '5 hours ago' },
  { type: 'playlist', title: 'Added to Late Night Coding', time: '1 day ago' },
  { type: 'follow', title: 'Started following Chill Vibes', time: '2 days ago' },
]

const tabs = ['Uploads', 'Playlists', 'Liked', 'Activity']

export function ProfileContent() {
  const [activeTab, setActiveTab] = useState('Uploads')

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="relative">
        {/* Banner */}
        <div className="h-48 rounded-2xl bg-gradient-to-br from-purple/40 via-cyan/20 to-purple/40 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple/20 via-transparent to-transparent" />
        </div>

        {/* Profile Info */}
        <div className="relative px-6 -mt-16">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-end">
            {/* Avatar */}
            <div className="h-32 w-32 rounded-full bg-gradient-to-br from-purple to-cyan p-1">
              <div className="h-full w-full rounded-full bg-background flex items-center justify-center">
                <span className="text-4xl font-bold text-foreground">JD</span>
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-foreground">John Doe</h1>
                <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-purple/20 to-cyan/20 text-xs font-medium text-cyan border border-cyan/30">
                  Pro Creator
                </span>
              </div>
              <p className="text-muted-foreground mb-4">
                Electronic music producer | Creating vibes since 2020
              </p>

              {/* Stats */}
              <div className="flex gap-6">
                <div className="text-center">
                  <p className="text-xl font-bold text-foreground">{userStats.uploads}</p>
                  <p className="text-xs text-muted-foreground">Uploads</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-foreground">{userStats.followers.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Followers</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-foreground">{userStats.following}</p>
                  <p className="text-xs text-muted-foreground">Following</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-foreground">{(userStats.totalPlays / 1000).toFixed(1)}K</p>
                  <p className="text-xs text-muted-foreground">Total Plays</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple to-cyan text-foreground font-medium transition-all hover:shadow-lg hover:shadow-purple/25 active:scale-95">
                <Edit2 className="h-4 w-4" />
                Edit Profile
              </button>
              <button className="p-2.5 rounded-xl glass border border-glass-border text-muted-foreground hover:text-foreground hover:border-purple/30 transition-all">
                <Share2 className="h-5 w-5" />
              </button>
              <button className="p-2.5 rounded-xl glass border border-glass-border text-muted-foreground hover:text-foreground hover:border-purple/30 transition-all">
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-glass-border pb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'px-5 py-2.5 rounded-xl text-sm font-medium transition-all',
              activeTab === tab
                ? 'bg-gradient-to-r from-purple/20 to-cyan/20 text-foreground border border-purple/30'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'Uploads' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground">Your Uploads</h2>
            <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              View all
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {userSongs.map((song) => (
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
        </div>
      )}

      {activeTab === 'Playlists' && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {['Late Night Coding', 'Morning Energy', 'Chill Vibes', 'Workout Mix'].map((name) => (
            <div
              key={name}
              className="group relative overflow-hidden rounded-2xl glass border border-glass-border p-5 transition-all hover:border-purple/30"
            >
              <div className="h-20 w-20 rounded-xl bg-gradient-to-br from-purple/40 to-cyan/40 mb-4 flex items-center justify-center">
                <ListMusic className="h-8 w-8 text-cyan" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">{name}</h3>
              <p className="text-xs text-muted-foreground">12 songs</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Liked' && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {userSongs.map((song) => (
            <SongCard
              key={song.title}
              title={song.title}
              artist="Various Artists"
              likes={song.likes}
              coverGradient={song.gradient}
            />
          ))}
        </div>
      )}

      {activeTab === 'Activity' && (
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 rounded-xl glass border border-glass-border"
            >
              <div className={cn(
                'h-10 w-10 rounded-full flex items-center justify-center',
                activity.type === 'upload' && 'bg-purple/20 text-purple',
                activity.type === 'like' && 'bg-pink-500/20 text-pink-500',
                activity.type === 'playlist' && 'bg-cyan/20 text-cyan',
                activity.type === 'follow' && 'bg-green-500/20 text-green-500'
              )}>
                {activity.type === 'upload' && <Music2 className="h-5 w-5" />}
                {activity.type === 'like' && <Heart className="h-5 w-5" />}
                {activity.type === 'playlist' && <ListMusic className="h-5 w-5" />}
                {activity.type === 'follow' && <Users className="h-5 w-5" />}
              </div>
              <div className="flex-1">
                <p className="text-sm text-foreground">{activity.title}</p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
