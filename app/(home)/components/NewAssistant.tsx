'use client'
import { Button } from '@/components/ui/button'
import { AssistantDialog } from './AssistantDialog';
import { PlusIcon } from 'lucide-react';
import { useState } from 'react';

export const NewAssistant = () => {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setOpen(true)}>
                Crear Asistente
                <PlusIcon />
            </Button>

            <AssistantDialog
                open={open}
                onOpenChange={setOpen}
                onSubmit={()=>{}}
            />
        </>
    )
}
