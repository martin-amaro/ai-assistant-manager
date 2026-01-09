'use client'
import { Button } from '@/components/ui/button'
import { Assistant } from '@/lib/types/assistant'
import React, { useState } from 'react'
import { AssistantDialog } from './AssistantDialog'
import { Pencil } from 'lucide-react'


export const EditAssistantButton = ({ assistant }: { assistant: Assistant }) => {
    const [editing, setEditing] = useState<Assistant | null>(null)

    return (
        <>
            <Button variant="outline" onClick={() => setEditing(assistant)} title="Editar asistente"> 
                <Pencil />
            </Button>

            <AssistantDialog
                open={!!editing}
                onOpenChange={(open) => !open && setEditing(null)}
                initialData={editing}
                onSubmit={() => { }}
            />
        </>
    )
}
