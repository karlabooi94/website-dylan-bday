"use client"

import { useState, useEffect } from "react"
import { Bangers } from "next/font/google"
import { RubberDuck } from "@/components/rubber-duck"
import { EggStampGrid } from "@/components/egg-stamp-grid"
import { HintReveal } from "@/components/hint-reveal"
import { DuckStats } from "@/components/duck-stats"
import { StartOverButton } from "@/components/start-over-button"
import { CelebrationOverlay } from "@/components/celebration-overlay"

const bangers = Bangers({ weight: "400", subsets: ["latin"] })

export default function HuntPage() {
  const [showCelebration, setShowCelebration] = useState(false)

  // Check if all ducks are found
  useEffect(() => {
    const checkAllFound = () => {
      const savedDucks = localStorage.getItem("foundDucks")
      if (savedDucks) {
        try {
          const ducks = JSON.parse(savedDucks)
          if (ducks.length === 50) {
            setShowCelebration(true)
          }
        } catch (e) {
          console.error("Error parsing saved ducks:", e)
        }
      }
    }

    // Check on initial load
    checkAllFound()

    // Listen for updates
    window.addEventListener("ducksUpdated", checkAllFound)

    return () => {
      window.removeEventListener("ducksUpdated", checkAllFound)
    }
  }, [])

  return (
    <main className="min-h-screen bg-yellow-50 text-yellow-900">
      {/* Duck Background Pattern */}
      <div className="fixed inset-0 z-0 opacity-5 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
          >
            <RubberDuck size={Math.floor(Math.random() * 40) + 20} />
          </div>
        ))}
      </div>

      {/* Celebration Overlay */}
      <CelebrationOverlay isVisible={showCelebration} onClose={() => setShowCelebration(false)} />

      {/* Header */}
      <header className="relative bg-yellow-400 py-6 overflow-hidden">
        <div className="absolute -left-10 top-10 transform -rotate-12">
          <RubberDuck size={100} />
        </div>
        <div className="absolute -right-10 top-10 transform rotate-12">
          <RubberDuck size={100} />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className={`${bangers.className} text-5xl md:text-7xl mb-2 text-yellow-800 drop-shadow-md`}>
            THE GREAT DUCK HUNT
          </h1>
          <p className="text-xl font-bold text-yellow-800 max-w-2xl mx-auto mb-4">
            Find all 50 rubber ducks hidden throughout your apartment!
          </p>
          <StartOverButton
            variant="outline"
            className="bg-white/80 border-yellow-400 text-yellow-800 hover:bg-yellow-100"
          />
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column - Stats & Hints */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className={`${bangers.className} text-3xl mb-4 text-yellow-600 text-center`}>DUCK HUNT MISSION</h2>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <RubberDuck size={24} className="mr-2 flex-shrink-0 mt-1" />
                  <span>
                    <strong>Location:</strong> Your basement apartment at 3437 W 2nd Avenue
                  </span>
                </li>
                <li className="flex items-start">
                  <RubberDuck size={24} className="mr-2 flex-shrink-0 mt-1" />
                  <span>
                    <strong>Mission:</strong> Find all 50 rubber yellow ducks
                  </span>
                </li>
                <li className="flex items-start">
                  <RubberDuck size={24} className="mr-2 flex-shrink-0 mt-1" />
                  <span>
                    <strong>Difficulty:</strong> Quacktastic
                  </span>
                </li>
                <li className="flex items-start">
                  <RubberDuck size={24} className="mr-2 flex-shrink-0 mt-1" />
                  <span>
                    <strong>Reward:</strong> The satisfaction of defeating the duck army
                  </span>
                </li>
              </ul>
            </div>

            <DuckStats />

            <div className="mt-6">
              <HintReveal />
            </div>
          </div>

          {/* Right Column - Duck Tracker */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className={`${bangers.className} text-3xl mb-6 text-yellow-600 text-center`}>DUCK TRACKER</h2>
              <p className="text-center mb-6 max-w-2xl mx-auto">
                <strong>Instructions:</strong> Each time you find a duck in your apartment, click on its corresponding
                egg stamp below. Watch it hatch!
                <span className="block mt-2 text-sm italic">Make sure your sound is on for the full experience!</span>
              </p>
              <EggStampGrid count={50} />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-yellow-400 py-4 text-center mt-8">
        <p className="text-yellow-800 font-medium">
          © {new Date().getFullYear()} The Great Duck Invasion | With love from Ben and Karla
        </p>
      </footer>
    </main>
  )
}
