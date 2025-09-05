"use client"

import { createContext, useContext, useEffect, useState, useRef, type ReactNode } from "react"

type SoundType = "quack" | "shame"

interface AudioContextType {
  playSound: (sound: SoundType) => void
  isMuted: boolean
  toggleMute: () => void
}

const AudioContext = createContext<AudioContextType | null>(null)

export function AudioProvider({ children }: { children: ReactNode }) {
  const [isMuted, setIsMuted] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false)
  const audioRefs = useRef<Record<SoundType, HTMLAudioElement | null>>({
    quack: null,
    shame: null,
  })

  // Initialize audio on client side only
  useEffect(() => {
    // Create audio elements
    audioRefs.current.quack = new Audio("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/075176_duck-quack-40345-rfPDRIK5T6hzQx2ch2tnwe2i4zczoT.mp3")
    audioRefs.current.shame = new Audio("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/shame-1-VEUqrapgiQTHNeZVUywsQDXmH6tlFJ.mp3")

    // Preload audio
    const preloadAudio = async () => {
      try {
        // Load each audio file
        for (const key in audioRefs.current) {
          const audio = audioRefs.current[key as SoundType]
          if (audio) {
            audio.load()

            // Try to play and immediately pause to check if audio works
            await audio.play()
            audio.pause()
            audio.currentTime = 0
          }
        }
        console.log("Audio initialized successfully")
        setIsInitialized(true)
      } catch (error) {
        console.warn("Audio initialization failed, will try on user interaction:", error)
      }
    }

    preloadAudio()

    // Add click listener to initialize audio on first user interaction
    const initializeOnInteraction = () => {
      if (!isInitialized) {
        preloadAudio()
        document.removeEventListener("click", initializeOnInteraction)
      }
    }

    document.addEventListener("click", initializeOnInteraction)

    // Cleanup
    return () => {
      document.removeEventListener("click", initializeOnInteraction)
      for (const key in audioRefs.current) {
        const audio = audioRefs.current[key as SoundType]
        if (audio) {
          audio.pause()
          audio.src = ""
        }
      }
    }
  }, [isInitialized])

  const playSound = (sound: SoundType) => {
    if (isMuted || !isInitialized) return

    const audio = audioRefs.current[sound]
    if (audio) {
      // Clone the audio element to allow overlapping sounds
      const audioClone = audio.cloneNode() as HTMLAudioElement
      audioClone.volume = sound === "quack" ? 0.7 : 0.5 // Adjust volume based on sound type

      audioClone.play().catch((error) => {
        console.warn(`Failed to play ${sound} sound:`, error)
      })
    }
  }

  const toggleMute = () => {
    setIsMuted((prev) => !prev)
  }

  return <AudioContext.Provider value={{ playSound, isMuted, toggleMute }}>{children}</AudioContext.Provider>
}

export function useAudio() {
  const context = useContext(AudioContext)
  if (!context) {
    throw new Error("useAudio must be used within an AudioProvider")
  }
  return context
}
