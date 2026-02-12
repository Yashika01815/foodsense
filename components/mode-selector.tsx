'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ChefHat, Leaf } from 'lucide-react'
import { Mode } from '@/lib/types'
import { useConversationStore } from '@/lib/store'

interface ModeSelectorProps {
  onBack: () => void
}

export default function ModeSelector({ onBack }: ModeSelectorProps) {
  const [selected, setSelected] = useState<Mode | null>(null)
  const router = useRouter()
  const setMode = useConversationStore((state) => state.setMode)
  const language = useConversationStore((state) => state.language)

  const handleSelect = (mode: Mode) => {
    setSelected(mode)
    setMode(mode)
    setTimeout(() => {
      router.push(`/conversation/${mode}`)
    }, 300)
  }

  const titles = {
    en: { title: 'Choose Your Path', subtitle: 'What would you like to explore?' },
    hi: { title: 'अपना रास्ता चुनें', subtitle: 'आप क्या सीखना चाहते हैं?' },
  }

  const t = titles[language]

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
            <h2 className="text-3xl font-bold text-foreground">{t.title}</h2>
            <p className="text-muted-foreground mt-1">{t.subtitle}</p>
          </div>
          <div className="w-10" />
        </div>

        {/* Mode Options */}
        <div className="grid md:grid-cols-2 gap-6">
          <ModeOption
            mode="recipe"
            icon={<ChefHat className="w-10 h-10" />}
            labels={language === 'en' ? { title: 'Recipe Generator', description: 'Get a personalized recipe with 13 questions' } : { title: 'रेसिपी जनरेटर', description: '13 सवालों के साथ एक व्यक्तिगत रेसिपी प्राप्त करें' }}
            isSelected={selected === 'recipe'}
            onClick={() => handleSelect('recipe')}
          />
          <ModeOption
            mode="wellness"
            icon={<Leaf className="w-10 h-10" />}
            labels={language === 'en' ? { title: 'Ayurvedic Wellness', description: 'Discover wellness guidance for your constitution' } : { title: 'आयुर्वेदिक कल्याण', description: 'अपने संविधान के लिए कल्याण मार्गदर्शन खोजें' }}
            isSelected={selected === 'wellness'}
            onClick={() => handleSelect('wellness')}
          />
        </div>

        {/* Info */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-800">
          {language === 'en' ? (
            <p>Both modes feature voice-guided conversations for hands-free interaction</p>
          ) : (
            <p>दोनों मोड हाथ-मुक्त इंटरैक्शन के लिए वॉयस-गाइडेड बातचीत की सुविधा देते हैं</p>
          )}
        </div>
      </div>
    </div>
  )
}

interface ModeOptionProps {
  mode: Mode
  icon: React.ReactNode
  labels: { title: string; description: string }
  isSelected: boolean
  onClick: () => void
}

function ModeOption({ mode, icon, labels, isSelected, onClick }: ModeOptionProps) {
  return (
    <button
      onClick={onClick}
      className={`p-8 rounded-2xl transition-all duration-300 text-left ${
        isSelected
          ? 'bg-accent text-accent-foreground shadow-lg scale-105'
          : 'bg-white hover:bg-secondary border-2 border-transparent hover:border-accent'
      }`}
    >
      <div className={`mb-4 ${isSelected ? 'text-accent-foreground' : 'text-accent'}`}>{icon}</div>
      <h3 className="text-2xl font-bold">{labels.title}</h3>
      <p className={`text-sm mt-2 ${isSelected ? 'text-accent-foreground/80' : 'text-muted-foreground'}`}>
        {labels.description}
      </p>
    </button>
  )
}
