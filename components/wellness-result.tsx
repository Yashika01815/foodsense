'use client'

import { Leaf, Volume2 } from 'lucide-react'
import { WellnessResult as WellnessResultType } from '@/lib/types'

interface WellnessResultProps {
  wellness: WellnessResultType
  onSpeak: (text: string) => void
  isSpeaking: boolean
}

export default function WellnessResult({ wellness, onSpeak, isSpeaking }: WellnessResultProps) {
  return (
    <div className="space-y-6">
      {/* Main Recommendation */}
      <div className="glass-effect rounded-3xl p-8 space-y-4 border-l-4 border-accent">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-foreground">Your Wellness Recommendation</h2>
          <button
            onClick={() => onSpeak(wellness.recommendation)}
            disabled={isSpeaking}
            className="p-2 hover:bg-secondary rounded-lg disabled:opacity-50 transition-colors"
            aria-label="Speak recommendation"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
        <p className="text-lg text-foreground leading-relaxed">{wellness.recommendation}</p>
      </div>

      {/* Daily Practices */}
      <div className="glass-effect rounded-2xl p-8 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-foreground">Recommended Practices</h3>
          <button
            onClick={() => onSpeak(wellness.practices.join('. '))}
            disabled={isSpeaking}
            className="p-2 hover:bg-secondary rounded-lg disabled:opacity-50 transition-colors"
            aria-label="Speak practices"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        <ul className="grid md:grid-cols-2 gap-3">
          {wellness.practices.map((practice, index) => (
            <li
              key={index}
              className="flex items-start gap-3 p-4 bg-white/50 rounded-lg text-foreground"
            >
              <Leaf className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <span>{practice}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Diet Guidance */}
      <div className="glass-effect rounded-2xl p-8 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-foreground">Diet Guidance</h3>
          <button
            onClick={() => onSpeak(wellness.diet_guidance)}
            disabled={isSpeaking}
            className="p-2 hover:bg-secondary rounded-lg disabled:opacity-50 transition-colors"
            aria-label="Speak diet guidance"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
        <p className="text-foreground leading-relaxed">{wellness.diet_guidance}</p>
      </div>

      {/* Herbs & Spices */}
      {wellness.herbs_spices && wellness.herbs_spices.length > 0 && (
        <div className="glass-effect rounded-2xl p-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-foreground">Beneficial Herbs & Spices</h3>
            <button
              onClick={() => onSpeak(wellness.herbs_spices.join(', '))}
              disabled={isSpeaking}
              className="p-2 hover:bg-secondary rounded-lg disabled:opacity-50 transition-colors"
              aria-label="Speak herbs"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {wellness.herbs_spices.map((herb, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-accent/10 border border-accent text-accent rounded-full text-sm font-medium"
              >
                {herb}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Daily Routine */}
      <div className="glass-effect rounded-2xl p-8 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-foreground">Suggested Daily Routine</h3>
          <button
            onClick={() => onSpeak(wellness.daily_routine)}
            disabled={isSpeaking}
            className="p-2 hover:bg-secondary rounded-lg disabled:opacity-50 transition-colors"
            aria-label="Speak daily routine"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
        <p className="text-foreground leading-relaxed whitespace-pre-wrap">{wellness.daily_routine}</p>
      </div>

      {/* Tips Box */}
      <div className="bg-blue-50 border-l-4 border-blue-400 rounded-lg p-6 text-blue-900">
        <h4 className="font-bold mb-2">Implementation Tips</h4>
        <ul className="text-sm space-y-1 list-disc list-inside">
          <li>Start with one practice at a time</li>
          <li>Consistency matters more than perfection</li>
          <li>Listen to your body and adjust as needed</li>
          <li>Consult with an Ayurvedic practitioner for personalized guidance</li>
        </ul>
      </div>
    </div>
  )
}
