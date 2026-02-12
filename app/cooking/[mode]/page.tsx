'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ChevronUp, ChevronDown, Volume2, X, Mic } from 'lucide-react'
import { Mode, RecipeResult } from '@/lib/types'
import { useConversationStore } from '@/lib/store'
import { speak, startListening, isSpeechRecognitionSupported, isSpeechSynthesisSupported } from '@/lib/voice-utils'

export default function CookingMode() {
  const params = useParams()
  const router = useRouter()
  const mode = params.mode as Mode

  const result = useConversationStore((state) => state.result)
  const language = useConversationStore((state) => state.language)

  const [currentStep, setCurrentStep] = useState(0)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [synthesisSupported, setSynthesisSupported] = useState(false)
  const [speechSupported, setSpeechSupported] = useState(false)
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set())

  useEffect(() => {
    setSynthesisSupported(isSpeechSynthesisSupported())
    setSpeechSupported(isSpeechRecognitionSupported())

    if (!result || mode !== 'recipe') {
      router.push('/results/recipe')
    }
  }, [result, mode, router])

  if (!result || mode !== 'recipe') {
    return null
  }

  const recipe = result as RecipeResult
  const step = recipe.steps[currentStep]

  const handleSpeak = async (text: string) => {
    if (!synthesisSupported) return
    try {
      setIsSpeaking(true)
      await speak(text, { language })
    } catch (error) {
      console.error('[v0] Speech error:', error)
    } finally {
      setIsSpeaking(false)
    }
  }

  const handleListenForNext = async () => {
    if (!speechSupported) return
    try {
      setIsListening(true)
      const transcript = await startListening(language)
      if (transcript.toLowerCase().includes('next') || transcript.toLowerCase().includes('आगे')) {
        handleNextStep()
      }
    } catch (error) {
      console.error('[v0] Listening error:', error)
    } finally {
      setIsListening(false)
    }
  }

  const handleNextStep = () => {
    if (currentStep < recipe.steps.length - 1) {
      setCompletedSteps((prev) => new Set([...prev, currentStep]))
      setCurrentStep(currentStep + 1)
      handleSpeak(recipe.steps[currentStep + 1])
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      handleSpeak(recipe.steps[currentStep - 1])
    }
  }

  const handleClose = () => {
    router.push(`/results/recipe`)
  }

  const progress = ((currentStep + 1) / recipe.steps.length) * 100

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-background via-secondary to-background z-50 flex flex-col">
      {/* Header */}
      <div className="bg-white/90 backdrop-blur-sm border-b border-border p-4 flex items-center justify-between sticky top-0">
        <div className="flex-1">
          <h1 className="text-xl font-bold text-foreground truncate">{recipe.name}</h1>
          <p className="text-sm text-muted-foreground">
            Step {currentStep + 1} of {recipe.steps.length}
          </p>
        </div>
        <button
          onClick={handleClose}
          className="p-2 hover:bg-secondary rounded-lg transition-colors"
          aria-label="Close cooking mode"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="h-1 bg-secondary">
        <div
          className="h-1 bg-accent transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 overflow-y-auto">
        <div className="w-full max-w-2xl space-y-8">
          {/* Current Step Display */}
          <div className="glass-effect rounded-3xl p-12 text-center space-y-6">
            <div className="text-6xl font-bold text-accent">{currentStep + 1}</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance leading-snug">
              {step}
            </h2>

            {/* Time Info */}
            {currentStep < Math.ceil(recipe.steps.length / 2) && (
              <div className="text-muted-foreground text-lg">
                Prep Phase: {Math.ceil(recipe.prepTime / recipe.steps.length)} min per step
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            {/* Voice Control */}
            {synthesisSupported && (
              <button
                onClick={() => handleSpeak(step)}
                disabled={isSpeaking}
                className="w-full bg-accent hover:bg-orange-600 disabled:opacity-50 text-accent-foreground font-bold py-4 px-6 rounded-2xl transition-all flex items-center justify-center gap-3 text-lg"
              >
                <Volume2 className="w-6 h-6" />
                {isSpeaking ? 'Speaking...' : 'Repeat Step'}
              </button>
            )}

            {speechSupported && (
              <button
                onClick={handleListenForNext}
                disabled={isListening}
                className={`w-full py-4 px-6 rounded-2xl transition-all flex items-center justify-center gap-3 font-bold text-lg ${
                  isListening
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                <Mic className="w-6 h-6" />
                {isListening ? 'Listening for "next"...' : 'Voice Control'}
              </button>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handlePrevStep}
                disabled={currentStep === 0}
                className="flex-1 border-2 border-muted text-foreground hover:border-foreground disabled:opacity-50 disabled:cursor-not-allowed font-bold py-4 px-4 rounded-2xl transition-all flex items-center justify-center gap-2"
              >
                <ChevronUp className="w-6 h-6" />
                Previous
              </button>

              <button
                onClick={handleNextStep}
                disabled={currentStep === recipe.steps.length - 1}
                className="flex-1 bg-accent hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-accent-foreground font-bold py-4 px-4 rounded-2xl transition-all flex items-center justify-center gap-2"
              >
                Next
                <ChevronDown className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Completed */}
          {currentStep === recipe.steps.length - 1 && (
            <div className="glass-effect rounded-2xl p-6 text-center space-y-3 border-2 border-accent">
              <div className="text-4xl">🎉</div>
              <h3 className="text-2xl font-bold text-foreground">Enjoy Your Meal!</h3>
              <p className="text-muted-foreground">Your dish is ready to serve.</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white/90 backdrop-blur-sm border-t border-border p-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <span>💡 Tip: Say "next" or tap Next to move forward</span>
      </div>
    </div>
  )
}
