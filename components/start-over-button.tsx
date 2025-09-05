"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { RotateCcw } from "lucide-react"

interface StartOverButtonProps {
  className?: string
  variant?: "default" | "outline" | "secondary" | "ghost" | "link" | "destructive"
  size?: "default" | "sm" | "lg" | "icon"
}

export function StartOverButton({ className = "", variant = "default", size = "default" }: StartOverButtonProps) {
  const router = useRouter()

  const handleStartOver = () => {
    if (window.confirm("Are you sure you want to start over? This will reset your progress.")) {
      // Clear all duck-related localStorage items
      localStorage.removeItem("foundDucks")

      // Redirect to the home page
      router.push("/")
    }
  }

  return (
    <Button onClick={handleStartOver} variant={variant} size={size} className={className}>
      <RotateCcw className="mr-2 h-4 w-4" />
      Start Over
    </Button>
  )
}
