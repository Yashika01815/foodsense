'use client'

import { useState } from 'react'
import { Mic2, Leaf, Home } from 'lucide-react'
import LanguageSelector from '@/components/language-selector'
import ModeSelector from '@/components/mode-selector'

type Page = 'home' | 'language' | 'mode'

export default function HomePage() {
  const [currentPage, setCurrentPage] = useState<Page>('home')

  const handleStart = () => {
    setCurrentPage('language')
  }

  const handleLanguageSelect = () => {
    setCurrentPage('mode')
  }

  const handleBack = () => {
    if (currentPage === 'mode') {
      setCurrentPage('language')
    } else if (currentPage === 'language') {
      setCurrentPage('home')
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary to-background flex items-center justify-center p-4">
      {currentPage === 'home' && (
        <HomePage_Welcome onStart={handleStart} />
      )}
      {currentPage === 'language' && (
        <LanguageSelector onSelect={handleLanguageSelect} onBack={handleBack} />
      )}
      {currentPage === 'mode' && (
        <ModeSelector onBack={handleBack} />
      )}
    </main>
  )
}

interface WelcomeProps {
  onStart: () => void
}

function HomePage_Welcome({ onStart }: WelcomeProps) {
  return (
    <div className="w-full max-w-2xl">
      <div className="glass-effect rounded-3xl p-8 md:p-12 shadow-2xl space-y-8 text-center">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex justify-center gap-2 mb-4">
            <Mic2 className="w-12 h-12 text-accent" />
            <Leaf className="w-12 h-12 text-accent" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            FoodSense AI
          </h1>
          <p className="text-lg text-muted-foreground">
            Your Personal Culinary & Wellness Companion
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-4 text-left">
          <FeatureCard
            icon={<Mic2 className="w-6 h-6" />}
            title="Voice Guided"
            description="Speak naturally and cook hands-free with AI"
          />
          <FeatureCard
            icon={<Leaf className="w-6 h-6" />}
            title="Ayurvedic Wellness"
            description="Personalized health guidance based on your constitution"
          />
          <FeatureCard
            icon={<Home className="w-6 h-6" />}
            title="Bilingual"
            description="English and Hindi for your convenience"
          />
          <FeatureCard
            icon={<Mic2 className="w-6 h-6" />}
            title="Personalized Recipes"
            description="13 questions to craft your perfect meal"
          />
        </div>

        {/* CTA Button */}
        <button
          onClick={onStart}
          className="w-full bg-accent hover:bg-orange-600 text-accent-foreground font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 text-lg shadow-lg"
        >
          Get Started
        </button>

        {/* Footer Note */}
        <p className="text-sm text-muted-foreground">
          Works best with microphone enabled. Chrome and Safari recommended.
        </p>
      </div>
    </div>
  )
}

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="bg-white/50 rounded-xl p-4 space-y-2">
      <div className="text-accent">{icon}</div>
      <h3 className="font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}
