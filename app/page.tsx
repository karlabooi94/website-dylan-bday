"use client"

import Image from "next/image"
import Link from "next/link"
import { Bangers } from "next/font/google"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

const bangers = Bangers({ weight: "400", subsets: ["latin"] })

export default function Home() {
  return (
    <main className="min-h-screen bg-yellow-50 flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto text-center"
      >
        <div className="relative w-full max-w-md mx-auto mb-8 rounded-lg overflow-hidden shadow-xl border-8 border-yellow-300">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-FV0YmJgIS9ZIiByFUPbry3mHHKks8d.png"
            alt="Dylan - The Duck Hunter"
            width={500}
            height={800}
            className="w-full"
            priority
          />
        </div>

        <h1 className={`${bangers.className} text-5xl md:text-7xl mb-8 text-yellow-800`}>Let the adventure begin.</h1>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.5 }}>
          <Link href="/poem">
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-white text-xl px-8 py-6">
              <span>Begin</span>
              <ArrowRight className="ml-2" />
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </main>
  )
}
