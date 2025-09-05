"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Plus, Minus } from "lucide-react"
import { RubberDuck } from "./rubber-duck"

interface DuckCounterProps {
  total: number
}

export function DuckCounter({ total }: DuckCounterProps) {
  const [found, setFound] = useState(0)
  const percentage = (found / total) * 100

  const handleIncrement = () => {
    if (found < total) {
      setFound(found + 1)
    }
  }

  const handleDecrement = () => {
    if (found > 0) {
      setFound(found - 1)
    }
  }

  const getMessage = () => {
    if (found === 0) return "The hunt hasn't begun!"
    if (found < 10) return "Just getting started!"
    if (found < 25) return "Making progress!"
    if (found < 40) return "Duck detective extraordinaire!"
    if (found < total) return "Almost there!"
    return "QUACK-TASTIC! YOU FOUND THEM ALL!"
  }

  return (
    <div className="bg-yellow-50 rounded-lg p-4 border-2 border-yellow-200">
      <h3 className="text-xl font-bold text-center mb-3 text-yellow-800">Duck Tracker</h3>

      <div className="flex items-center justify-between mb-4">
        <Button
          variant="outline"
          size="icon"
          onClick={handleDecrement}
          disabled={found === 0}
          className="h-10 w-10 rounded-full border-2 border-yellow-300"
        >
          <Minus className="h-4 w-4" />
        </Button>

        <div className="flex items-center">
          <RubberDuck size={32} />
          <span className="text-3xl font-bold mx-2">{found}</span>
          <span className="text-gray-500">/ {total}</span>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={handleIncrement}
          disabled={found === total}
          className="h-10 w-10 rounded-full border-2 border-yellow-300"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <Progress value={percentage} className="h-3 mb-2" />

      <p className="text-center font-medium text-yellow-700 mt-2">{getMessage()}</p>
    </div>
  )
}
