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
import { Bot } from 'lucide-react'
import Link from 'next/link'
import { NewButton } from './NewButton'

export const NoAssistantsFound = () => {
    return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <Bot />
                </EmptyMedia>
                <EmptyTitle>No hay asistentes creados todavía</EmptyTitle>
                <EmptyDescription>Crea uno nuevo y disfruta de tu asistente de IA</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
                <NewButton />
            </EmptyContent>
        </Empty>
    )
}
