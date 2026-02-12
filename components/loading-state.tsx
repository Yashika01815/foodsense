'use client'

import { Utensils } from 'lucide-react'

export default function LoadingState() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary to-background flex items-center justify-center p-4">
      <div className="w-full max-w-md glass-effect rounded-3xl p-12 text-center space-y-6">
        <div className="flex justify-center">
          <div className="relative w-20 h-20">
            <Utensils className="w-20 h-20 text-accent voice-button-pulse" />
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground">Creating Your Result</h2>
          <p className="text-muted-foreground">Our AI chef is preparing something delicious...</p>
        </div>

        {/* Animated dots */}
        <div className="flex justify-center gap-1">
          <div className="w-2 h-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </main>
  )
}
