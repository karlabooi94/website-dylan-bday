"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Bangers, Caveat } from "next/font/google"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight } from "lucide-react"

const bangers = Bangers({ weight: "400", subsets: ["latin"] })
const caveat = Caveat({ subsets: ["latin"] })

export default function PoemPage() {
  const [displayedText, setDisplayedText] = useState("")
  const [isTypingComplete, setIsTypingComplete] = useState(false)
  const [showImage, setShowImage] = useState(false)
  const [showButton, setShowButton] = useState(false)
  const [typingIndex, setTypingIndex] = useState(0)

  const poem = `Roses are red, violets are blue,
You'll never believe what's waiting for you.
In drawers and shoes, behind your shampoo,
Fifty small spies are watching you too.

They quack in silence, they're sneaky and sly,
One might be perched where your undies lie.
They've taken your house, they've made it their home,
From bathroom to bedroom, wherever you roam.

So don't try to run, don't think to shoo…
This duck invasion says: quack you!`

  // Custom typing animation effect
  useEffect(() => {
    if (typingIndex < poem.length) {
      const typingTimer = setTimeout(() => {
        setDisplayedText(poem.substring(0, typingIndex + 1))
        setTypingIndex(typingIndex + 1)
      }, 50) // Adjust speed here

      return () => clearTimeout(typingTimer)
    } else if (!isTypingComplete) {
      setIsTypingComplete(true)
    }
  }, [typingIndex, poem, isTypingComplete])

  // Show image and button after typing completes
  useEffect(() => {
    if (isTypingComplete) {
      const imageTimer = setTimeout(() => {
        setShowImage(true)
      }, 1000)

      const buttonTimer = setTimeout(() => {
        setShowButton(true)
      }, 2000)

      return () => {
        clearTimeout(imageTimer)
        clearTimeout(buttonTimer)
      }
    }
  }, [isTypingComplete])

  return (
    <main className="min-h-screen bg-yellow-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl mx-auto text-center">
        <div
          className={`${caveat.className} text-xl md:text-2xl text-yellow-800 mb-8 min-h-[400px] whitespace-pre-line`}
        >
          {displayedText}
          {typingIndex < poem.length && <span className="inline-block w-2 h-5 bg-yellow-800 ml-1 animate-pulse"></span>}
        </div>

        <AnimatePresence>
          {isTypingComplete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <p className={`${caveat.className} text-2xl font-bold text-yellow-800`}>With love, from Ben and Karla</p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showImage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <div className="relative w-full max-w-md mx-auto rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-uUfNZyVwpVW7Dk3VNaJk7i1kOYxQJ5.png"
                  alt="Ben and Karla - The Duck Pranksters"
                  width={600}
                  height={400}
                  className="w-full"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showButton && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Link href="/hunt">
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-white text-xl px-8 py-6">
                  <span>Let the hunt begin</span>
                  <ArrowRight className="ml-2" />
                </Button>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  )
}
