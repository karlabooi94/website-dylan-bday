"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertTriangle, Eye, EyeOff, Volume2, VolumeX } from "lucide-react"
import { RubberDuck } from "./rubber-duck"
import { motion, AnimatePresence } from "framer-motion"
import { useAudio } from "./audio-manager"

export function HintReveal() {
  const [revealed, setRevealed] = useState(false)
  const [clickCount, setClickCount] = useState(0)
  const { playSound, isMuted, toggleMute } = useAudio()

  const handleReveal = () => {
    setRevealed(true)
    setClickCount(clickCount + 1)

    // Play shame bell sound
    playSound("shame")
  }

  const handleHide = () => {
    setRevealed(false)
  }

  const getShameMessage = () => {
    if (clickCount === 1) return "Really, Dylan? Already looking for hints?"
    if (clickCount === 2) return "Seriously? Clicking again won't help!"
    if (clickCount === 3) return "This is getting embarrassing for you..."
    if (clickCount === 4) return "We're judging you so hard right now."
    if (clickCount >= 5) return "SHAME! SHAME! SHAME! 🔔"
  }

  return (
    <Card className="p-6 bg-white shadow-lg border-2 border-yellow-300">
      <div className="text-center">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-yellow-800">Need a Hint?</h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMute}
            className="h-8 w-8"
            title={isMuted ? "Enable sound" : "Mute sound"}
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </Button>
        </div>

        {!revealed ? (
          <Button onClick={handleReveal} className="bg-yellow-500 hover:bg-yellow-600 text-white">
            <Eye className="mr-2 h-4 w-4" />
            Give Me a Hint
          </Button>
        ) : (
          <AnimatePresence>
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="bg-yellow-100 p-4 rounded-lg">
                <div className="flex justify-center mb-2">
                  <AlertTriangle className="h-8 w-8 text-yellow-600" />
                </div>
                <p className="font-bold text-yellow-800">{getShameMessage()}</p>
                <div className="mt-4 flex justify-center space-x-2">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1 }}
                  >
                    <RubberDuck size={24} />
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1, delay: 0.3 }}
                  >
                    <RubberDuck size={24} />
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1, delay: 0.6 }}
                  >
                    <RubberDuck size={24} />
                  </motion.div>
                </div>
                <p className="mt-4 text-yellow-700">
                  No hints for you! True duck hunters rely on skill and determination.
                </p>
                <p className="mt-2 italic text-yellow-600 text-sm">(The ducks are laughing at you right now)</p>
              </div>

              <Button variant="outline" onClick={handleHide} className="border-yellow-300">
                <EyeOff className="mr-2 h-4 w-4" />
                Hide This Shame
              </Button>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </Card>
  )
}
