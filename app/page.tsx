'use client'

import Background from '@/components/Background'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import HowItWorks from '@/components/HowItWorks'
import IntentDemo from '@/components/IntentDemo'
import SocialProof from '@/components/SocialProof'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Background />
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <IntentDemo />
      <SocialProof />
      <FinalCTA />
      <Footer />
    </>
  )
}
