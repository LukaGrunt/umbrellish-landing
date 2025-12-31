'use client'

import { useState, FormEvent } from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('success')
        setMessage('Access requested. We\'ll be in touch.')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.message || 'Something went wrong. Please try again.')
      }
    } catch (error) {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }

    // Reset status after 5 seconds
    setTimeout(() => {
      setStatus('idle')
      setMessage('')
    }, 5000)
  }

  return (
    <main className="relative z-10 flex items-center min-h-screen px-6 md:px-12 lg:px-16 xl:px-24">
      <div className="max-w-4xl w-full">
        {/* Headline */}
        <motion.h1
          className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold mb-8 md:mb-12 leading-[0.95]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="text-gray-500 mb-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            You tell.
          </motion.div>
          <motion.div
            className="text-white"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Umbrellish does.
          </motion.div>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-gray-400 text-base md:text-lg lg:text-xl max-w-2xl mb-10 md:mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          The first intent-based layer for DeFi. AI-powered execution across any protocol. Simply state your goal, and let the network resolve the path.
        </motion.p>

        {/* Email form */}
        {status === 'success' ? (
          <motion.div
            className="text-white text-lg mb-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            {message}
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="flex items-center gap-0 max-w-lg bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email to request access"
                required
                disabled={status === 'loading'}
                className="flex-1 px-6 py-4 bg-transparent text-white placeholder:text-gray-600 focus:outline-none disabled:opacity-50 text-sm md:text-base"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="px-6 md:px-8 py-4 bg-brand-orange text-black font-semibold transition-all duration-200 disabled:opacity-50 hover:bg-orange-500 flex items-center gap-2 text-sm md:text-base"
              >
                <span>{status === 'loading' ? 'Requesting...' : 'Access'}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            {status === 'error' && (
              <p className="text-red-400 text-sm mt-3">{message}</p>
            )}
          </motion.form>
        )}

        {/* Status indicators */}
        <motion.div
          className="flex items-center gap-6 text-sm text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            <span>Encrypted</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>Waitlist: <span className="text-brand-orange">Open</span></span>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
