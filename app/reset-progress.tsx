"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function ResetProgress() {
  const router = useRouter()

  useEffect(() => {
    // Clear all duck-related localStorage items
    localStorage.removeItem("foundDucks")

    // Redirect to the home page
    router.push("/")
  }, [router])

  return (
    <div className="min-h-screen bg-yellow-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Resetting progress...</h1>
        <p>Redirecting to start page...</p>
      </div>
    </div>
  )
}
