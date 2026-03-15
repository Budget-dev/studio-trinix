
"use client"

import { useState } from "react"
import { BrainCircuit, Send, Loader2, Info, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { explainCyberConcept } from "@/ai/flows/cyber-concept-explainer"

export function ConceptExplainer() {
  const [concept, setConcept] = useState("")
  const [explanation, setExplanation] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleExplain = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!concept.trim()) return
    
    setIsLoading(true)
    setExplanation(null)
    try {
      const result = await explainCyberConcept({ concept })
      setExplanation(result.explanation)
    } catch (error) {
      console.error(error)
      setExplanation("Sorry, I encountered an error while trying to explain this concept.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="max-w-3xl mx-auto border-2 border-primary/20 shadow-xl overflow-hidden">
      <div className="bg-primary/5 p-6 border-b border-primary/10">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-primary p-2 rounded-lg">
            <BrainCircuit className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              AI Cyber Explainer
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            </CardTitle>
            <CardDescription>
              Struggling with a complex term? Let our AI simplify it for you.
            </CardDescription>
          </div>
        </div>
      </div>
      
      <CardContent className="pt-6">
        <form onSubmit={handleExplain} className="flex gap-2">
          <Input 
            placeholder="e.g., 'What is SQL Injection?' or 'Explain Zero Trust'" 
            value={concept}
            onChange={(e) => setConcept(e.target.value)}
            className="flex-grow h-12 text-lg border-2 focus-visible:ring-primary"
            disabled={isLoading}
          />
          <Button 
            type="submit" 
            className="h-12 px-6 bg-primary"
            disabled={isLoading || !concept.trim()}
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </Button>
        </form>

        {explanation && (
          <div className="mt-8 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="bg-background rounded-xl p-6 border-2 border-dashed border-primary/30 relative">
              <div className="absolute -top-3 left-4 px-2 bg-background text-primary font-bold text-xs flex items-center gap-1 uppercase tracking-widest">
                <Info className="w-3 h-3" />
                Simplified Explanation
              </div>
              <p className="text-lg leading-relaxed text-secondary/90 italic">
                "{explanation}"
              </p>
            </div>
          </div>
        )}
      </CardContent>

      {!explanation && !isLoading && (
        <CardFooter className="bg-muted/30 py-4 flex justify-center">
          <p className="text-xs text-muted-foreground flex items-center gap-1.5 font-medium">
            <Sparkles className="w-3 h-3 text-primary" />
            Powered by Trinix AI Learning Engine
          </p>
        </CardFooter>
      )}
    </Card>
  )
}
