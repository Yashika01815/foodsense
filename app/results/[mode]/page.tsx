'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Volume2, ChefHat, Leaf, Home } from 'lucide-react'
import { Mode, RecipeResult, WellnessResult } from '@/lib/types'
import { useConversationStore } from '@/lib/store'
import { speak, stopSpeaking, isSpeechSynthesisSupported } from '@/lib/voice-utils'
import RecipeResult from '@/components/recipe-result'
import WellnessResult from '@/components/wellness-result'
import LoadingState from '@/components/loading-state'

export default function ResultsPage() {
  const params = useParams()
  const router = useRouter()
  const mode = params.mode as Mode

  const language = useConversationStore((state) => state.language)
  const answers = useConversationStore((state) => state.answers)
  const result = useConversationStore((state) => state.result)
  const setResult = useConversationStore((state) => state.setResult)
  const reset = useConversationStore((state) => state.reset)

  const [isLoading, setIsLoading] = useState(!result)
  const [error, setError] = useState<string | null>(null)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [synthesisSupported, setSynthesisSupported] = useState(false)

  useEffect(() => {
    setSynthesisSupported(isSpeechSynthesisSupported())
  }, [])

  useEffect(() => {
    if (!result) {
      generateResult()
    } else {
      setIsLoading(false)
    }
  }, [])

  const generateResult = async () => {
    try {
      setIsLoading(true)
      setError(null)

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          answers,
          language,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate result')
      }

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      setResult(data)
    } catch (err) {
      console.error('[v0] Generation error:', err)
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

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

  const handleNewConversation = () => {
    stopSpeaking()
    reset()
    router.push('/')
  }

  if (isLoading) {
    return <LoadingState />
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-background via-secondary to-background flex items-center justify-center p-4">
        <div className="w-full max-w-2xl glass-effect rounded-3xl p-8 text-center space-y-6">
          <div className="text-6xl">⚠️</div>
          <h2 className="text-2xl font-bold text-foreground">Something went wrong</h2>
          <p className="text-muted-foreground">{error}</p>
          <div className="flex gap-3">
            <button
              onClick={() => generateResult()}
              className="flex-1 bg-accent hover:bg-orange-600 text-accent-foreground font-bold py-3 px-4 rounded-xl transition-all"
            >
              Try Again
            </button>
            <button
              onClick={handleNewConversation}
              className="flex-1 border-2 border-muted text-foreground hover:border-foreground py-3 px-4 rounded-xl transition-all"
            >
              Start Over
            </button>
          </div>
        </div>
      </main>
    )
  }

  if (!result) {
    return null
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary to-background p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={handleNewConversation}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors p-2 rounded-lg hover:bg-secondary"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Home</span>
          </button>
          <div className="text-center flex-1">
            <h1 className="text-3xl font-bold text-foreground">
              {mode === 'recipe' ? 'Your Personalized Recipe' : 'Your Wellness Plan'}
            </h1>
          </div>
          {synthesisSupported && (
            <button
              onClick={() => handleSpeak(`Your ${mode === 'recipe' ? 'recipe' : 'wellness plan'} is ready`)}
              disabled={isSpeaking}
              className="p-2 rounded-lg hover:bg-secondary disabled:opacity-50 transition-colors"
              aria-label="Speak results"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Results */}
        {mode === 'recipe' && result ? (
          <RecipeResult
            recipe={result as RecipeResult}
            onSpeak={handleSpeak}
            isSpeaking={isSpeaking}
          />
        ) : (
          <WellnessResult
            wellness={result as WellnessResult}
            onSpeak={handleSpeak}
            isSpeaking={isSpeaking}
          />
        )}

        {/* Action Buttons */}
        <div className="glass-effect rounded-2xl p-6 flex gap-3 sticky bottom-0">
          <button
            onClick={handleNewConversation}
            className="flex-1 bg-accent hover:bg-orange-600 text-accent-foreground font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Start New
          </button>
          <button
            onClick={() => router.push(`/cooking/${mode}`)}
            disabled={mode !== 'recipe'}
            className="flex-1 border-2 border-accent text-accent hover:bg-accent/10 disabled:opacity-50 disabled:cursor-not-allowed font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <ChefHat className="w-5 h-5" />
            Cooking Mode
          </button>
        </div>
      </div>
    </main>
  )
}
