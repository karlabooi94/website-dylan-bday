"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { RubberDuck } from "./rubber-duck"
import { Button } from "@/components/ui/button"
import { RefreshCw, Crown } from "lucide-react"
import { StartOverButton } from "@/components/start-over-button"
import dynamic from "next/dynamic"
import Image from "next/image"
import { useAudio } from "./audio-manager"

// Dynamically import react-confetti to avoid SSR issues
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false })

interface EggStampGridProps {
  count: number
}

export function EggStampGrid({ count }: EggStampGridProps) {
  const [foundDucks, setFoundDucks] = useState<number[]>([])
  const [flyingDuck, setFlyingDuck] = useState<{ id: number; x: number; y: number } | null>(null)
  const [crackingEgg, setCrackingEgg] = useState<number | null>(null)
  const [showConfetti, setShowConfetti] = useState(false)
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
  const [celebrationActive, setCelebrationActive] = useState(false)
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

  // Load found ducks from localStorage on initial render
  useEffect(() => {
    const savedDucks = localStorage.getItem("foundDucks")
    if (savedDucks) {
      try {
        const ducks = JSON.parse(savedDucks)
        setFoundDucks(ducks)

        // Check if all ducks are found to show celebration
        if (ducks.length === count) {
          setCelebrationActive(true)
          setShowConfetti(true)
        }
      } catch (e) {
        console.error("Error parsing saved ducks:", e)
      }
    }
  }, [count])

  // Save found ducks to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("foundDucks", JSON.stringify(foundDucks))
    // Dispatch custom event for other components to listen to
    window.dispatchEvent(new Event("ducksUpdated"))

    // Check if all ducks are found
    if (foundDucks.length === count && !celebrationActive) {
      setCelebrationActive(true)
      setShowConfetti(true)

      // Stop confetti after 10 seconds
      setTimeout(() => {
        setShowConfetti(false)
      }, 10000)
    }
  }, [foundDucks, count, celebrationActive])

  const handleEggClick = (id: number, event: React.MouseEvent) => {
    if (foundDucks.includes(id)) return

    // Get click position for animation starting point
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2

    // Play quack sound
    playSound("quack")

    // Start cracking animation
    setCrackingEgg(id)

    // After cracking animation, start flying animation
    setTimeout(() => {
      setCrackingEgg(null)
      setFlyingDuck({ id, x, y })

      // After flying animation completes, add to found ducks
      setTimeout(() => {
        setFoundDucks((prev) => [...prev, id])
        setFlyingDuck(null)
      }, 1500)
    }, 1000)
  }

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all found ducks? This cannot be undone.")) {
      setFoundDucks([])
      localStorage.removeItem("foundDucks")
      window.dispatchEvent(new Event("ducksUpdated"))
      setCelebrationActive(false)
      setShowConfetti(false)
    }
  }

  const handleFindAll = () => {
    if (
      window.confirm("Are you sure you want to mark all ducks as found? This is cheating, but we won't tell anyone!")
    ) {
      // Create array of all duck IDs
      const allDucks = Array.from({ length: count }, (_, i) => i + 1)

      // Set all ducks as found
      setFoundDucks(allDucks)

      // Play quack sound
      playSound("quack")

      // Trigger celebration
      setCelebrationActive(true)
      setShowConfetti(true)

      // Stop confetti after 10 seconds
      setTimeout(() => {
        setShowConfetti(false)
      }, 10000)
    }
  }

  return (
    <div>
      {/* Confetti overlay */}
      {showConfetti && (
        <ReactConfetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={true}
          numberOfPieces={200}
          colors={["#FFDE59", "#FFA94D", "#FF8787", "#74C0FC", "#8CE99A"]}
        />
      )}

      <div className="flex justify-between items-center mb-4">
        <p className="text-lg font-bold">
          Ducks Found: <span className="text-yellow-600">{foundDucks.length}</span> / {count}
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={handleReset}
          className="border-yellow-400 text-yellow-800 hover:bg-yellow-100"
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          Reset All Ducks
        </Button>
      </div>

      <div className="grid grid-cols-5 sm:grid-cols-10 gap-3">
        {Array.from({ length: count }).map((_, i) => {
          const duckId = i + 1
          const isFound = foundDucks.includes(duckId)
          const isCracking = crackingEgg === duckId

          return (
            <motion.button
              key={duckId}
              onClick={(e) => handleEggClick(duckId, e)}
              className={`relative aspect-square flex items-center justify-center rounded-full 
                ${isFound ? "bg-yellow-100" : isCracking ? "bg-yellow-300" : "bg-yellow-200 hover:bg-yellow-300"} 
                transition-colors duration-300 shadow-md overflow-hidden`}
              disabled={isFound}
              whileHover={!isFound && !isCracking ? { scale: 1.05 } : undefined}
              whileTap={!isFound && !isCracking ? { scale: 0.95 } : undefined}
            >
              {/* Egg shell */}
              <div
                className={`absolute inset-0 rounded-full border-4 border-yellow-400 
                  ${isCracking ? "animate-crack" : ""}`}
              >
                {isCracking && (
                  <>
                    <div className="absolute top-0 left-0 w-1/2 h-full bg-yellow-200 border-r-2 border-yellow-400 rounded-l-full animate-crack-left"></div>
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-yellow-200 border-l-2 border-yellow-400 rounded-r-full animate-crack-right"></div>
                  </>
                )}
              </div>

              <span className="text-yellow-800 font-bold text-lg z-10">{duckId}</span>

              {/* Duck peek animation on hover */}
              {!isFound && !isCracking && (
                <motion.div
                  className="absolute bottom-0 left-1/2 transform -translate-x-1/2"
                  initial={{ y: 40 }}
                  whileHover={{ y: 20 }}
                >
                  <RubberDuck size={30} />
                </motion.div>
              )}

              {/* Duck hatching animation */}
              {isCracking && (
                <motion.div
                  className="absolute"
                  initial={{ scale: 0.3, y: 10 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <RubberDuck size={40} />
                </motion.div>
              )}

              {isFound && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", duration: 0.5 }}
                >
                  <div className="absolute w-full h-full bg-yellow-100 rounded-full opacity-80"></div>
                  <span className="relative text-yellow-600 text-xs font-bold">FOUND</span>
                  <div className="absolute bottom-1">
                    <RubberDuck size={20} />
                  </div>
                </motion.div>
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Flying duck animation */}
      <AnimatePresence>
        {flyingDuck && (
          <motion.div
            key={`flying-duck-${flyingDuck.id}`}
            initial={{
              position: "fixed",
              x: flyingDuck.x,
              y: flyingDuck.y,
              scale: 0.5,
              opacity: 0,
              zIndex: 50,
            }}
            animate={{
              x: [flyingDuck.x, flyingDuck.x - 50, flyingDuck.x + 50, window.innerWidth],
              y: [flyingDuck.y, flyingDuck.y - 100, flyingDuck.y - 200, -100],
              scale: [0.5, 1, 1, 1.5],
              opacity: [0, 1, 1, 0],
              rotate: [0, -10, 10, 20],
            }}
            transition={{
              duration: 1.5,
              ease: "easeInOut",
            }}
            className="fixed z-50 pointer-events-none"
          >
            <RubberDuck
              size={60}
              color={["yellow", "orange", "red", "blue", "green"][Math.floor(Math.random() * 5)] as any}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Splash effect when clicking */}
      <AnimatePresence>
        {flyingDuck && (
          <motion.div
            key={`splash-${flyingDuck.id}`}
            initial={{
              position: "fixed",
              x: flyingDuck.x - 50,
              y: flyingDuck.y - 50,
              scale: 0,
              opacity: 0,
            }}
            animate={{
              scale: [0, 1.5],
              opacity: [0, 0.7, 0],
            }}
            transition={{ duration: 0.5 }}
            className="fixed z-40 pointer-events-none w-24 h-24 rounded-full bg-yellow-300"
          />
        )}
      </AnimatePresence>

      {/* "I've Found Them All" button */}
      {foundDucks.length < count && (
        <div className="mt-8 flex justify-center">
          <Button
            onClick={handleFindAll}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-6 py-6 text-lg rounded-lg shadow-lg"
          >
            <Crown className="mr-2 h-5 w-5" />
            I've Found Them All
          </Button>
        </div>
      )}

      {/* Celebration message */}
      {foundDucks.length === count && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-6 bg-yellow-100 rounded-lg border-2 border-yellow-400"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <div className="relative w-32 h-32">
              <Image src="/king-duck.png" alt="King Duck" fill className="object-contain" />
            </div>

            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-yellow-800 mb-2">CONGRATULATIONS!</h3>
              <p className="text-lg mb-2">You've found all the ducks! The invasion has been defeated!</p>
              <p className="text-xl font-bold text-yellow-700 mb-1">Your prize is your sanity!</p>
              <p className="text-xl font-bold text-yellow-700">Congratulations Dylan for being the King Duck!</p>
            </div>
          </div>

          <div className="flex justify-center mt-4 space-x-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  repeat: Number.POSITIVE_INFINITY,
                  duration: 1.5,
                  delay: i * 0.2,
                }}
              >
                <RubberDuck size={40} color={["yellow", "orange", "red", "blue", "green"][i] as any} />
              </motion.div>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <StartOverButton size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-6 py-3" />
          </div>
        </motion.div>
      )}
    </div>
  )
}
