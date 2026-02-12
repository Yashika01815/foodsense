'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Mode } from '@/lib/types'
import { useConversationStore } from '@/lib/store'
import { getFlow } from '@/lib/conversation-flows'
import ConversationFlow from '@/components/conversation-flow'

export default function ConversationPage() {
  const params = useParams()
  const router = useRouter()
  const mode = params.mode as Mode
  
  const language = useConversationStore((state) => state.language)
  const currentMode = useConversationStore((state) => state.mode)
  const currentStep = useConversationStore((state) => state.currentStep)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    if (mode && !currentMode) {
      router.push('/')
    } else {
      setIsReady(true)
    }
  }, [mode, currentMode, router])

  if (!isReady || !currentMode) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-background via-secondary to-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </main>
    )
  }

  const flow = getFlow(currentMode, language)

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary to-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-4 p-2 hover:bg-secondary rounded-lg transition-colors inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm">Back</span>
        </button>

        {/* Progress Indicator */}
        <div className="glass-effect rounded-t-3xl p-6 border-b">
          <h1 className="text-2xl font-bold text-foreground mb-2">{flow.title}</h1>
          <div className="w-full bg-secondary rounded-full h-2">
            <div
              className="bg-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / flow.steps.length) * 100}%` }}
            />
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Question {currentStep} of {flow.steps.length}
          </p>
        </div>

        {/* Conversation Flow */}
        <ConversationFlow flow={flow} mode={currentMode} />
      </div>
    </main>
  )
}
