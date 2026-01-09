import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { useData } from '@/context/DataContext'
import { Assistant } from '@/lib/types/assistant'
import { BookCopy } from 'lucide-react'
import React, { useState } from 'react'

export const Rules = ({ assistant }: { assistant: Assistant }) => {
  const [rules, setRules] = useState(assistant.rules);
  const { addAssistant } = useData();

  const handleSave = () => {
    const data = {
      ...assistant,
      rules,
    }
    addAssistant(data)
  }

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookCopy className='w-5' />
          Entrenamiento del asistente
        </CardTitle>
        <CardDescription>
          Define las reglas y directrices que el asistente debe seguir al interactuar contigo.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">

        <Textarea
          className="h-64 border rounded-md p-4 text-sm text-neutral-800 resize-none"
          onChange={(e) => setRules(e.target.value)}
          value={rules}
          maxLength={500}
          placeholder='Ejemplo: Siempre sé cordial.'
        ></Textarea>

        <div className="flex justify-end">
          <Button
            onClick={handleSave}
            disabled={rules === assistant.rules}

          >
            Guardar
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
