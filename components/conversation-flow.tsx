'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Mic, MicOff, Send, Volume2, SkipForward } from 'lucide-react'
import { Mode } from '@/lib/types'
import { ConversationFlow as ConversationFlowType } from '@/lib/conversation-flows'
import { useConversationStore } from '@/lib/store'
import {
  startListening,
  speak,
  stopListening,
  stopSpeaking,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
} from '@/lib/voice-utils'

interface ConversationFlowProps {
  flow: ConversationFlowType
  mode: Mode
}

export default function ConversationFlow({ flow, mode }: ConversationFlowProps) {
  const router = useRouter()
  const currentStep = useConversationStore((state) => state.currentStep)
  const answers = useConversationStore((state) => state.answers)
  const language = useConversationStore((state) => state.language)
  const setCurrentStep = useConversationStore((state) => state.setCurrentStep)
  const setAnswer = useConversationStore((state) => state.setAnswer)
  const setIsListening = useConversationStore((state) => state.setIsListening)
  const setIsSpeaking = useConversationStore((state) => state.setIsSpeaking)
  const setError = useConversationStore((state) => state.setError)

  const [textInput, setTextInput] = useState('')
  const [isListening, setLocalIsListening] = useState(false)
  const [isSpeaking, setLocalIsSpeaking] = useState(false)
  const [speechSupported, setSpeechSupported] = useState(false)
  const [synthesisSupported, setSynthesisSupported] = useState(false)

  useEffect(() => {
    setSpeechSupported(isSpeechRecognitionSupported())
    setSynthesisSupported(isSpeechSynthesisSupported())

    // Auto-speak the question on load
    if (flow.steps[currentStep - 1] && synthesisSupported) {
      speakQuestion()
    }
  }, [currentStep, synthesisSupported, flow.steps])

  const currentQuestion = flow.steps[currentStep - 1]
  const currentAnswer = answers[currentStep] as string || ''

  const speakQuestion = async () => {
    if (!synthesisSupported || !currentQuestion) return
    try {
      setLocalIsSpeaking(true)
      setIsSpeaking(true)
      await speak(currentQuestion.question, { language })
    } catch (error) {
      console.error('[v0] Speech error:', error)
      setError(String(error))
    } finally {
      setLocalIsSpeaking(false)
      setIsSpeaking(false)
    }
  }

  const startRecording = async () => {
    if (!speechSupported) {
      setError('Speech recognition is not supported in your browser')
      return
    }

    try {
      setLocalIsListening(true)
      setIsListening(true)
      stopSpeaking()
      const transcript = await startListening(language)
      if (transcript) {
        setTextInput(transcript)
      }
    } catch (error) {
      console.error('[v0] Recording error:', error)
      setError(String(error))
    } finally {
      setLocalIsListening(false)
      setIsListening(false)
    }
  }

  const handleSubmit = async (value: string) => {
    if (!value.trim()) return

    try {
      setAnswer(currentStep, value.trim())
      setTextInput('')

      // Move to next question or results
      if (currentStep < flow.steps.length) {
        setCurrentStep(currentStep + 1)
      } else {
        // All questions answered, go to results
        router.push(`/results/${mode}`)
      }
    } catch (error) {
      console.error('[v0] Submit error:', error)
      setError(String(error))
    }
  }

  const handleVoiceSubmit = async () => {
    if (!currentAnswer && !textInput) {
      setError('Please provide an answer')
      return
    }
    handleSubmit(textInput || currentAnswer)
  }

  const handleSkip = () => {
    setAnswer(currentStep, 'Not specified')
    if (currentStep < flow.steps.length) {
      setCurrentStep(currentStep + 1)
    } else {
      router.push(`/results/${mode}`)
    }
  }

  if (!currentQuestion) {
    return (
      <div className="glass-effect rounded-b-3xl p-8 text-center">
        <p className="text-muted-foreground">Loading question...</p>
      </div>
    )
  }

  return (
    <div className="glass-effect rounded-b-3xl p-8 space-y-6">
      {/* Question Display */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-foreground">{currentQuestion.question}</h2>
        {currentQuestion.helpText && (
          <p className="text-sm text-muted-foreground">{currentQuestion.helpText}</p>
        )}
      </div>

      {/* Text Input */}
      <div className="space-y-3">
        <input
          type="text"
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          placeholder={currentQuestion.placeholder}
          className="w-full px-4 py-3 rounded-xl border border-input bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              handleSubmit(textInput)
            }
          }}
          disabled={isListening || isSpeaking}
        />
      </div>

      {/* Voice Controls */}
      {speechSupported && (
        <div className="flex gap-2">
          <button
            onClick={startRecording}
            disabled={isSpeaking || isListening}
            className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
              isListening
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-secondary text-foreground hover:bg-secondary/80 disabled:opacity-50'
            }`}
            aria-label="Start voice recording"
          >
            {isListening ? (
              <>
                <MicOff className="w-5 h-5" />
                Listening...
              </>
            ) : (
              <>
                <Mic className="w-5 h-5" />
                Speak
              </>
            )}
          </button>

          {synthesisSupported && (
            <button
              onClick={speakQuestion}
              disabled={isSpeaking || isListening}
              className="px-4 py-3 rounded-xl bg-secondary text-foreground hover:bg-secondary/80 disabled:opacity-50 transition-all duration-200 flex items-center gap-2"
              aria-label="Repeat question"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() => handleSubmit(textInput || currentAnswer)}
          disabled={!textInput && !currentAnswer}
          className="flex-1 bg-accent hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-accent-foreground font-bold py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
        >
          <Send className="w-5 h-5" />
          Continue
        </button>

        {currentStep > 1 && (
          <button
            onClick={handleSkip}
            className="px-4 py-3 rounded-xl border-2 border-muted text-muted-foreground hover:border-foreground hover:text-foreground transition-all duration-200 flex items-center gap-2"
            aria-label="Skip this question"
          >
            <SkipForward className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Error Message */}
      {useConversationStore((state) => state.error) && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-800">
          {useConversationStore((state) => state.error)}
        </div>
      )}
    </div>
  )
}
