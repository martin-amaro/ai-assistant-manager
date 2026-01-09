'use client'
import React, { useEffect } from 'react'

import { Button } from "@/components/ui/button"
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemGroup,
    ItemTitle,
} from "@/components/ui/item"
import Image from 'next/image'
import { BotMessageSquare, BrainCircuit, Pencil, Trash } from 'lucide-react'
import { useData } from '@/context/DataContext'
import { ButtonGroup } from '@/components/ui/button-group'
import { EditAssistantButton } from './EditAssistantButton'
import Link from 'next/link'

export const AssistantList = () => {
    const { assistants, addAssistant } = useData();

    return (
        <div className="flex w-full flex-col gap-6">
            <ItemGroup className="gap-4">
                {assistants.map((ai) => (
                    <Item key={ai.name} variant="outline" asChild role="listitem">
                        <a href="#">
                            <ItemMedia variant="image">
                                <div className='flex items-center justify-center size-10 rounded-sm bg-blue-200 text-2xl text-shadow-sm text-shadow-black/15'>
                                    {ai.icon || '🔶'}
                                </div>


                            </ItemMedia>
                            <ItemContent>
                                <ItemTitle className="line-clamp-1">
                                    {ai.name} -{" "}
                                    <span className="text-muted-foreground">{ai.language}</span>
                                </ItemTitle>
                                <ItemDescription>{ai.tone}</ItemDescription>
                            </ItemContent>
                            <ItemContent className="flex-none text-center">
                                <div className="flex justify-center gap-2 ">
                                    <ButtonGroup>
                                        <EditAssistantButton assistant={ai} />
                                        <Button asChild variant="outline" title="Entrenar asistente">
                                            {/* <Link href={`/${ai.id}`}> */}
                                                <BotMessageSquare />
                                            {/* </Link> */}
                                        </Button>
                                        <Button variant="outline" title="Eliminar asistente">
                                            <Trash />
                                        </Button>
                                    </ButtonGroup>
                                </div>
                            </ItemContent>
                        </a>
                    </Item>
                ))}
            </ItemGroup>
        </div>
    )
}
