import React from 'react'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Button } from '@/components/ui/button'
import { BrainCircuit } from 'lucide-react'
import Link from 'next/link'

export const NoAssistant = () => {
    return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <BrainCircuit />
                </EmptyMedia>
                <EmptyTitle>No se encontró el asistente</EmptyTitle>
                <EmptyDescription>No se encontró ningún asistente con ese ID.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
                <Button variant={'outline'} asChild>
                    <Link href={'/'}>Volver al inicio</Link>
                </Button>
            </EmptyContent>
        </Empty>
    )
}
