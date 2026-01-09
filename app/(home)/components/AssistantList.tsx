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
import { Bot, BotMessageSquare, BrainCircuit, GlobeIcon, Pencil, Trash } from 'lucide-react'
import { useData } from '@/context/DataContext'
import { ButtonGroup } from '@/components/ui/button-group'
import { EditButton } from './EditButton'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { getTone } from '@/lib/mapping/tones';
import { getLanguage } from '@/lib/mapping/languages';
import { DeleteButton } from './DeleteButton'
import { NoAssistantsFound } from './NoAssistantsFound'

export const AssistantList = () => {
    const { assistants, addAssistant } = useData();

    return (
        <div className="flex w-full flex-col gap-6">
            <ItemGroup className="gap-4">
                {assistants.length === 0 ? (
                    <NoAssistantsFound />
                ) : (
                    assistants.map((ai) => (
                        <Item key={ai.id} variant="outline" asChild role="listitem">
                            <div>
                                <ItemMedia variant="image">
                                    <div className="flex items-center justify-center size-10 rounded-sm bg-blue-200 text-2xl">
                                        {ai.icon || <Bot />}
                                    </div>
                                </ItemMedia>

                                <ItemContent className="flex-1">
                                    <ItemTitle className="line-clamp-1 font-semibold text-base">
                                        {ai.name}
                                    </ItemTitle>

                                    <div className="flex items-center gap-3 mt-1">
                                        <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">
                                            {getTone(ai.tone)}
                                        </Badge>

                                        <div className="flex items-center gap-1 text-muted-foreground">
                                            <GlobeIcon size={12} />
                                            <span className="text-xs">
                                                {getLanguage(ai.language)}
                                            </span>
                                        </div>
                                    </div>
                                </ItemContent>

                                <ItemContent className="flex-none text-center">
                                    <ButtonGroup>
                                        <EditButton assistant={ai} />
                                        <Button asChild variant="outline">
                                            <Link href={`/${ai.id}`}>
                                                <BotMessageSquare />
                                            </Link>
                                        </Button>
                                        <DeleteButton assistant={ai} />
                                    </ButtonGroup>
                                </ItemContent>
                            </div>
                        </Item>
                    ))
                )}
            </ItemGroup>

        </div>
    )
}
