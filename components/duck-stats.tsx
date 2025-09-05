"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RubberDuck } from "./rubber-duck"

export function DuckStats() {
  const [foundCount, setFoundCount] = useState(0)
  const totalDucks = 50

  useEffect(() => {
    // Get found ducks from localStorage
    const updateFoundCount = () => {
      const savedDucks = localStorage.getItem("foundDucks")
      if (savedDucks) {
        try {
          const ducks = JSON.parse(savedDucks)
          setFoundCount(ducks.length)
        } catch (e) {
          console.error("Error parsing saved ducks:", e)
          setFoundCount(0)
        }
      } else {
        setFoundCount(0)
      }
    }

    // Update count on initial load
    updateFoundCount()

    // Set up event listener for storage changes
    window.addEventListener("storage", updateFoundCount)

    // Custom event for when ducks are updated within the same window
    window.addEventListener("ducksUpdated", updateFoundCount)

    return () => {
      window.removeEventListener("storage", updateFoundCount)
      window.removeEventListener("ducksUpdated", updateFoundCount)
    }
  }, [])

  const getProgressColor = () => {
    const percentage = (foundCount / totalDucks) * 100
    if (percentage < 25) return "bg-red-500"
    if (percentage < 50) return "bg-orange-500"
    if (percentage < 75) return "bg-yellow-500"
    return "bg-green-500"
  }

  const getMessage = () => {
    if (foundCount === 0) return "The hunt hasn't begun!"
    if (foundCount < 10) return "Just getting started!"
    if (foundCount < 25) return "Making progress!"
    if (foundCount < 40) return "Duck detective extraordinaire!"
    if (foundCount < totalDucks) return "Almost there!"
    return "QUACK-TASTIC! YOU FOUND THEM ALL!"
  }

  const getLocationHint = () => {
    if (foundCount < 10) return "Check the bathroom!"
    if (foundCount < 20) return "Look in the kitchen cabinets!"
    if (foundCount < 30) return "Check under furniture!"
    if (foundCount < 40) return "Look in your closet!"
    return "Check all the small hiding spots!"
  }

  return (
    <Card className="p-6 bg-white shadow-lg border-2 border-yellow-200">
      <h2 className="text-xl font-bold mb-4 text-center text-yellow-800">Duck Hunt Progress</h2>

      <div className="flex items-center justify-center mb-4">
        <div className="flex items-center">
          <RubberDuck size={32} />
          <span className="text-4xl font-bold mx-2">{foundCount}</span>
          <span className="text-gray-500 text-xl">/ {totalDucks}</span>
        </div>
      </div>

      <Progress value={(foundCount / totalDucks) * 100} className={`h-4 mb-3 ${getProgressColor()}`} />

      <p className="text-center font-medium text-yellow-700 mb-3 text-lg">{getMessage()}</p>

      {foundCount > 0 && foundCount < totalDucks && (
        <div className="mt-4 bg-yellow-100 p-3 rounded-lg">
          <p className="text-sm font-medium text-yellow-800">
            <span className="font-bold">Hint:</span> {getLocationHint()}
          </p>
        </div>
      )}

      {foundCount === totalDucks && (
        <div className="mt-4 bg-green-100 p-3 rounded-lg">
          <p className="text-sm font-bold text-green-800 text-center">Congratulations! You've found all the ducks!</p>
        </div>
      )}
    </Card>
  )
}
