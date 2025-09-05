"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import dynamic from "next/dynamic"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { useAudio } from "./audio-manager"

// Dynamically import react-confetti to avoid SSR issues
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false })

interface CelebrationOverlayProps {
  isVisible: boolean
  onClose: () => void
}

export function CelebrationOverlay({ isVisible, onClose }: CelebrationOverlayProps) {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
  const { playSound } = useAudio()

  // Set window size for confetti
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    // Set initial size
    handleResize()

    // Add event listener
    window.addEventListener("resize", handleResize)

    // Clean up
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Play sound when overlay becomes visible
  useEffect(() => {
    if (isVisible) {
      playSound("quack")
    }
  }, [isVisible, playSound])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
        >
          <ReactConfetti
            width={windowSize.width}
            height={windowSize.height}
            recycle={true}
            numberOfPieces={200}
            colors={["#FFDE59", "#FFA94D", "#FF8787", "#74C0FC", "#8CE99A"]}
          />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="relative bg-white rounded-lg p-8 max-w-md mx-4 text-center"
          >
            <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>

            <div className="flex justify-center mb-4">
              <div className="relative w-32 h-32">
                <Image src="/king-duck.png" alt="King Duck" fill className="object-contain" />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-yellow-800 mb-4">QUACK-TASTIC!</h2>
            <p className="text-xl mb-4">You've found all the ducks!</p>
            <p className="text-lg font-bold text-yellow-700 mb-2">Your prize is your sanity!</p>
            <p className="text-lg font-bold text-yellow-700">Congratulations Dylan for being the King Duck!</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
