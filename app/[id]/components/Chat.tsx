'use client'

import React, { useEffect, useRef, useState } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { Ellipsis, MessageCircle, Send } from 'lucide-react'
import { Assistant } from '@/lib/types/assistant'
import { generateAIResponse } from '@/lib/ai/ai.service'

type Message = {
  id: number
  role: 'user' | 'assistant'
  content: string
}

const MOCK_RESPONSES = [
  'Claro, puedo ayudarte con eso.',
  'Entiendo, dame un segundo.',
  'Esa es una buena pregunta.',
  'Aquí tienes una posible respuesta simulada.',
  'Perfecto, continuemos.',
]

export const Chat = ({ assistant }: { assistant: Assistant }) => {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages, loading])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true);

    const aiMessage: Message = {
      id: Date.now() + 1,
      role: 'assistant',
      content: await generateAIResponse(input, assistant),
    }
    setMessages((prev) => [...prev, aiMessage])
    setLoading(false)

  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className='w-5' />
          Chat
        </CardTitle>
        <CardDescription>
          Interactúa con tu asistente de IA personalizado.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          ref={scrollRef}
          className="h-62 overflow-y-auto border rounded-md p-4 space-y-3 text-sm"
        >
          {messages.length === 0 && (
            <p className="text-muted-foreground">
              No hay mensajes aún.
            </p>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                'max-w-[80%] rounded-md px-3 py-2',
                msg.role === 'user'
                  ? 'ml-auto bg-primary text-primary-foreground'
                  : 'mr-auto bg-muted text-muted-foreground'
              )}
            >
              {msg.content}
            </div>
          ))}

          {loading && (
            <div className="w-fit! bg-muted rounded-md px-3 py-2 text-muted-foreground">
              <Ellipsis />
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <Input
            placeholder="Escribe un mensaje..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          />
          <Button onClick={sendMessage} disabled={loading}>
            <Send />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
