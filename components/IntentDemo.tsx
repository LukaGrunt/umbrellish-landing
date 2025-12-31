'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const exampleIntents = [
  'Swap 1000 USDT to BTC at best rate',
  'Provide liquidity to SOV-RBTC pool',
  'Lend 5 BTC and earn yield',
  'Bridge 500 USDC from Ethereum',
]

export default function IntentDemo() {
  const [currentIntent, setCurrentIntent] = useState(0)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showResult, setShowResult] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setShowResult(false)
      setIsAnalyzing(false)
      setCurrentIntent((prev) => (prev + 1) % exampleIntents.length)
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const analyzeTimeout = setTimeout(() => {
      setIsAnalyzing(true)
    }, 2000)

    const resultTimeout = setTimeout(() => {
      setShowResult(true)
      setIsAnalyzing(false)
    }, 4500)

    return () => {
      clearTimeout(analyzeTimeout)
      clearTimeout(resultTimeout)
    }
  }, [currentIntent])

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            See It In Action
          </h2>
          <p className="text-gray-400 text-lg md:text-xl">
            Watch how Umbrellish transforms your intent into execution
          </p>
        </motion.div>

        {/* Demo Widget */}
        <motion.div
          className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Input Section */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-400 mb-3">
              Your Intent
            </label>
            <div className="relative">
              <div className="flex items-center gap-3 px-6 py-5 rounded-xl bg-black/40 border border-zinc-700">
                <svg className="w-6 h-6 text-brand-orange flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentIntent}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-white text-lg font-medium"
                  >
                    {exampleIntents[currentIntent]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Analysis Section */}
          <AnimatePresence>
            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-8 overflow-hidden"
              >
                <div className="p-6 rounded-xl bg-purple-500/10 border border-purple-500/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full border-2 border-purple-400 border-t-transparent animate-spin" />
                    <span className="text-purple-300 font-medium">AI Analyzing...</span>
                  </div>
                  <div className="space-y-2 text-sm text-gray-400">
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      Scanning 7 DEX protocols...
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      Calculating optimal route...
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      Simulating execution...
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Result Section */}
          <AnimatePresence>
            {showResult && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="p-6 rounded-xl bg-green-500/10 border border-green-500/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                      <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-green-300 font-medium">Ready to Execute</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-gray-500 mb-1">Best Rate</div>
                      <div className="text-white font-semibold">0.0423 BTC</div>
                    </div>
                    <div>
                      <div className="text-gray-500 mb-1">You Save</div>
                      <div className="text-green-400 font-semibold">$12.40</div>
                    </div>
                    <div>
                      <div className="text-gray-500 mb-1">Execution Time</div>
                      <div className="text-white font-semibold">~2.3s</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Indicator Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {exampleIntents.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setShowResult(false)
                  setIsAnalyzing(false)
                  setCurrentIntent(index)
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIntent ? 'bg-brand-orange w-8' : 'bg-zinc-700'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
