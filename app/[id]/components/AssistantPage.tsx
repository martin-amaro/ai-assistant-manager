'use client'

import {
  Card,
  CardAction,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useData } from "@/context/DataContext"
import { NoAssistant } from "./NoAssistant"
import { EditButton } from "@/app/(home)/components/EditButton"
import { Bot, GlobeIcon, Trash } from "lucide-react"
import { Chat } from "./Chat"
import { Badge } from "@/components/ui/badge"
import { getTone } from "@/lib/mapping/tones"
import { getLanguage } from "@/lib/mapping/languages"
import { Rules } from "./Rules"
import { DeleteButton } from "@/app/(home)/components/DeleteButton"
import { ButtonGroup } from "@/components/ui/button-group"

export default function AssistantPage({ id }: { id: string }) {
  const { getAssistantById } = useData()
  const assistant = getAssistantById(id)

  if (!assistant) {
    return <NoAssistant />
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div className="flex gap-3">
            <div className="flex size-10 items-center justify-center rounded-sm bg-blue-200 text-2xl text-shadow-sm text-shadow-black/15">
              {assistant.icon || <Bot />}
            </div>

            <div className="flex flex-col gap-1">
              <CardTitle>{assistant?.name}</CardTitle>

              <div className="flex items-center gap-3 mt-1">
                <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">
                  {getTone(assistant.tone)}
                </Badge>

                <div className="flex items-center gap-1 text-muted-foreground">
                  <GlobeIcon size={12} />
                  <span className="text-xs">{getLanguage(assistant.language)}</span>
                </div>
              </div>
            </div>
          </div>

          <CardAction>
            <div className="flex gap-2">
              <ButtonGroup>
                <EditButton assistant={assistant} />
                <DeleteButton assistant={assistant} redirect/>
              </ButtonGroup>
            </div>
          </CardAction>
        </CardHeader>
      </Card>


      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Rules assistant={assistant} />
        <Chat assistant={assistant} />
      </div>
    </div>
  )
}
