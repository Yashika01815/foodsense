'use client'

import { useState, useEffect } from 'react'
import { ArrowLeft, Globe } from 'lucide-react'
import { Language } from '@/lib/types'
import { useConversationStore } from '@/lib/store'

interface LanguageSelectorProps {
  onSelect: () => void
  onBack: () => void
}

export default function LanguageSelector({ onSelect, onBack }: LanguageSelectorProps) {
  const [selected, setSelected] = useState<Language | null>(null)
  const setLanguage = useConversationStore((state) => state.setLanguage)

  const handleSelect = (language: Language) => {
    setSelected(language)
    setLanguage(language)
    setTimeout(() => onSelect(), 300)
  }

  return (
    <div className="w-full max-w-2xl">
      <div className="glass-effect rounded-3xl p-8 md:p-12 shadow-2xl space-y-8">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-6 h-6 text-muted-foreground" />
          </button>
          <div className="flex-1 text-center">
            <h2 className="text-3xl font-bold text-foreground">Choose Language</h2>
            <p className="text-muted-foreground mt-1">Select your preferred language</p>
          </div>
          <div className="w-10" />
        </div>

        {/* Language Options */}
        <div className="grid md:grid-cols-2 gap-4">
          <LanguageOption
            language="en"
            label="English"
            flag="🇺🇸"
            description="Start in English"
            isSelected={selected === 'en'}
            onClick={() => handleSelect('en')}
          />
          <LanguageOption
            language="hi"
            label="हिन्दी"
            flag="🇮🇳"
            description="हिंदी में शुरुआत करें"
            isSelected={selected === 'hi'}
            onClick={() => handleSelect('hi')}
          />
        </div>

        {/* Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
          <p>You can switch languages anytime during the conversation</p>
        </div>
      </div>
    </div>
  )
}

interface LanguageOptionProps {
  language: Language
  label: string
  flag: string
  description: string
  isSelected: boolean
  onClick: () => void
}

function LanguageOption({
  language,
  label,
  flag,
  description,
  isSelected,
  onClick,
}: LanguageOptionProps) {
  return (
    <button
      onClick={onClick}
      className={`p-6 rounded-2xl transition-all duration-300 text-left ${
        isSelected
          ? 'bg-accent text-accent-foreground shadow-lg scale-105'
          : 'bg-white hover:bg-secondary border-2 border-transparent hover:border-accent'
      }`}
    >
      <div className="text-4xl mb-3">{flag}</div>
      <h3 className="text-xl font-bold">{label}</h3>
      <p className={`text-sm mt-1 ${isSelected ? 'text-accent-foreground/80' : 'text-muted-foreground'}`}>
        {description}
      </p>
    </button>
  )
}
