import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { wedding } from '../../config/wedding'
import { useI18n } from '../../i18n'

export function MusicController({ isActive }: { isActive: boolean }) {
  const { t } = useI18n()
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const music = wedding.music

  useEffect(() => {
    if (!music) return
    const audio = new Audio(music)
    audio.loop = true
    audio.volume = 0.35
    audio.muted = false
    audioRef.current = audio
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    return () => { audio.pause(); audio.removeEventListener('play', onPlay); audio.removeEventListener('pause', onPause); audioRef.current = null }
  }, [music])

  const beginPlayback = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      await audio.play()
    } catch {
      // If the browser blocks audible autoplay, preserve a playing loop silently.
      audio.muted = true
      setIsMuted(true)
      try { await audio.play() } catch { /* the music control remains available */ }
    }
  }, [])

  useEffect(() => { if (isActive) void beginPlayback() }, [isActive, beginPlayback])

  const toggleSound = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      try { await audio.play() } catch { return }
    }
    audio.muted = !audio.muted
    setIsMuted(audio.muted)
  }

  if (!isActive || !music) return null
  return <AnimatePresence><motion.button initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .5, duration: .4 }} onClick={toggleSound} aria-label={isMuted ? t.soundOn : t.soundOff} className="fixed right-5 top-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/10 bg-ivory/85 text-charcoal shadow-sm backdrop-blur-md transition-colors hover:border-champagne/50 hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/60">
    {isPlaying && !isMuted ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
  </motion.button></AnimatePresence>
}
