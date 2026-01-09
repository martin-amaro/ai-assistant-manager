import React from 'react'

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

export const AssistantList = () => {

    const assistants = [
        {
            name: "Asistente de Ventas",
            tone: "Profesional",
            language: "Español",
            duration: "3:45",
        },
        {
            name: "Coffee Shop Conversations",
            tone: "The Morning Brew",
            language: "Urban Stories",
            duration: "4:05",
        },
        {
            name: "Digital Rain",
            tone: "Cyber Symphony",
            language: "Binary Beats",
            duration: "3:30",
        },
    ]
    return (
        <div className="flex w-full flex-col gap-6">
            <ItemGroup className="gap-4">
                {assistants.map((ai) => (
                    <Item key={ai.name} variant="outline" asChild role="listitem">
                        <a href="#">
                            <ItemMedia variant="image">
                                <img
                                    src={`https://github.com/evilrabbit.png`}
                                    alt={ai.name}
                                    width={32}
                                    height={32}
                                    className="object-cover grayscale"
                                />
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
                                    <Button variant="outline">
                                        <Pencil />
                                    </Button>
                                    <Button variant="outline">
                                        <BotMessageSquare />
                                    </Button>
                                    <Button variant="outline">
                                        <Trash />
                                    </Button>
                                </div>
                            </ItemContent>
                        </a>
                    </Item>
                ))}
            </ItemGroup>
        </div>
    )
}
