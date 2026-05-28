'use client'

import { useState, useCallback } from 'react'
import { 
  Upload, 
  Music, 
  Image as ImageIcon, 
  Sparkles, 
  X,
  Check,
  Loader2
} from 'lucide-react'
import { cn } from '@/lib/utils'

const genres = [
  'Electronic', 'Hip Hop', 'Pop', 'Rock', 'R&B', 'Jazz', 
  'Classical', 'Ambient', 'Lo-Fi', 'Indie', 'Metal', 'Country'
]

const moods = [
  { name: 'Energetic', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
  { name: 'Chill', color: 'bg-cyan/20 text-cyan border-cyan/30' },
  { name: 'Happy', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
  { name: 'Melancholic', color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' },
  { name: 'Romantic', color: 'bg-pink-500/20 text-pink-400 border-pink-500/30' },
  { name: 'Focus', color: 'bg-purple/20 text-purple border-purple/30' },
  { name: 'Dark', color: 'bg-slate-700/20 text-slate-300 border-slate-600/30' },
  { name: 'Uplifting', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
]

export function UploadForm() {
  const [isDragging, setIsDragging] = useState(false)
  const [audioFile, setAudioFile] = useState<File | null>(null)
  const [coverImage, setCoverImage] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('')
  const [selectedMoods, setSelectedMoods] = useState<string[]>([])
  const [description, setDescription] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('audio/')) {
      setAudioFile(file)
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setAudioFile(file)
    }
  }

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setCoverImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const toggleMood = (mood: string) => {
    setSelectedMoods(prev => 
      prev.includes(mood) 
        ? prev.filter(m => m !== mood)
        : [...prev, mood]
    )
  }

  const generateDescription = async () => {
    setIsGenerating(true)
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000))
    setDescription(`A ${selectedMoods.join(', ').toLowerCase() || 'captivating'} ${selectedGenre.toLowerCase() || 'electronic'} track that takes listeners on an immersive sonic journey. ${title ? `"${title}" features` : 'Features'} rich textures and dynamic soundscapes that blend modern production techniques with timeless musical elements.`)
    setIsGenerating(false)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Upload Your Track</h1>
        <p className="text-muted-foreground">Share your music with the world and let AI help you reach the right audience.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - File Uploads */}
        <div className="space-y-6">
          {/* Audio Upload */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">Audio File</label>
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                'relative rounded-2xl border-2 border-dashed transition-all duration-300 p-8',
                isDragging 
                  ? 'border-cyan bg-cyan/10' 
                  : 'border-glass-border hover:border-purple/50 hover:bg-muted/30',
                audioFile && 'border-green-500/50 bg-green-500/10'
              )}
            >
              <input
                type="file"
                accept="audio/*"
                onChange={handleFileSelect}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <div className="flex flex-col items-center text-center">
                {audioFile ? (
                  <>
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500/20 mb-4">
                      <Check className="h-7 w-7 text-green-500" />
                    </div>
                    <p className="text-sm font-medium text-foreground mb-1">{audioFile.name}</p>
                    <p className="text-xs text-muted-foreground">{(audioFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                    <button 
                      onClick={(e) => { e.preventDefault(); setAudioFile(null) }}
                      className="mt-3 text-xs text-muted-foreground hover:text-foreground"
                    >
                      Remove file
                    </button>
                  </>
                ) : (
                  <>
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-purple/20 to-cyan/20 mb-4">
                      <Upload className="h-7 w-7 text-cyan" />
                    </div>
                    <p className="text-sm font-medium text-foreground mb-1">
                      Drag and drop your audio file
                    </p>
                    <p className="text-xs text-muted-foreground">or click to browse</p>
                    <p className="text-xs text-muted-foreground mt-2">MP3, WAV, FLAC up to 50MB</p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Cover Image Upload */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">Cover Art</label>
            <div className="relative rounded-2xl border border-glass-border overflow-hidden aspect-square max-w-[200px]">
              <input
                type="file"
                accept="image/*"
                onChange={handleCoverUpload}
                className="absolute inset-0 opacity-0 cursor-pointer z-10"
              />
              {coverImage ? (
                <>
                  <img src={coverImage} alt="Cover" className="w-full h-full object-cover" />
                  <button 
                    onClick={(e) => { e.preventDefault(); setCoverImage(null) }}
                    className="absolute top-2 right-2 z-20 p-1.5 rounded-full bg-background/80 text-foreground hover:bg-background"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full bg-muted/30 text-center p-4">
                  <ImageIcon className="h-8 w-8 text-muted-foreground mb-2" />
                  <p className="text-xs text-muted-foreground">Upload cover art</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Form Fields */}
        <div className="space-y-6">
          {/* Title */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">Song Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter your song title"
              className="w-full rounded-xl bg-muted/50 border border-glass-border py-3 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple/50"
            />
          </div>

          {/* Genre */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">Genre</label>
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="w-full rounded-xl bg-muted/50 border border-glass-border py-3 px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-purple/50 appearance-none cursor-pointer"
            >
              <option value="" className="bg-background">Select a genre</option>
              {genres.map(genre => (
                <option key={genre} value={genre} className="bg-background">{genre}</option>
              ))}
            </select>
          </div>

          {/* Mood Selector */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">Mood Tags</label>
            <div className="flex flex-wrap gap-2">
              {moods.map(mood => (
                <button
                  key={mood.name}
                  onClick={() => toggleMood(mood.name)}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-xs font-medium transition-all',
                    selectedMoods.includes(mood.name)
                      ? mood.color
                      : 'border-glass-border text-muted-foreground hover:border-foreground/30'
                  )}
                >
                  {mood.name}
                  {selectedMoods.includes(mood.name) && (
                    <Check className="inline-block h-3 w-3 ml-1" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* AI Description */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-foreground">Description</label>
              <button
                onClick={generateDescription}
                disabled={isGenerating}
                className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-purple/20 to-cyan/20 px-3 py-1.5 text-xs font-medium text-cyan hover:from-purple/30 hover:to-cyan/30 transition-colors disabled:opacity-50"
              >
                {isGenerating ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <Sparkles className="h-3 w-3" />
                )}
                AI Generate
              </button>
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your track or let AI generate a description..."
              rows={4}
              className="w-full rounded-xl bg-muted/50 border border-glass-border py-3 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple/50 resize-none"
            />
          </div>

          {/* Submit Button */}
          <button 
            className="w-full rounded-xl bg-gradient-to-r from-purple to-cyan py-3.5 font-medium text-foreground transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100"
            disabled={!audioFile || !title}
          >
            <div className="flex items-center justify-center gap-2">
              <Music className="h-5 w-5" />
              Upload Track
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
