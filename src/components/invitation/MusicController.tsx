import { useEffect, useRef, useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { wedding } from '../../config/wedding'

interface MusicControllerProps {
  isActive: boolean
}

export function MusicController({ isActive }: MusicControllerProps) {
  const music = wedding.music
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const hasStarted = useRef(false)
  const userMuted = useRef(false)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    if (!music) return
    const audio = new Audio(music)
    audio.loop = true
    audio.volume = 0.35
    audioRef.current = audio

    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)

    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.pause()
      audioRef.current = null
    }
  }, [music])

  const startMusic = useCallback(async () => {
    if (!audioRef.current || hasStarted.current || userMuted.current) return
    try {
      await audioRef.current.play()
      hasStarted.current = true
    } catch {
      // Autoplay blocked — user can tap unmute
    }
  }, [])

  useEffect(() => {
    if (isActive) {
      startMusic()
    }
  }, [isActive, startMusic])

  const toggleMute = async () => {
    if (!audioRef.current) return

    if (audioRef.current.paused) {
      userMuted.current = false
      try {
        await audioRef.current.play()
        hasStarted.current = true
      } catch {
        // Ignore
      }
    } else {
      audioRef.current.pause()
      userMuted.current = true
    }
  }

  if (!isActive || !music) return null

  return (
    <AnimatePresence>
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        onClick={toggleMute}
        aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
        className="fixed top-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/10 bg-ivory/85 text-charcoal shadow-sm backdrop-blur-md transition-colors hover:border-champagne/50 hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/60"
      >
        {isPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </motion.button>
    </AnimatePresence>
  )
}
