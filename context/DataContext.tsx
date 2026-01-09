'use client'
import React, {
    createContext,
    useContext,
    useState,
    ReactNode,
} from 'react'
import { Assistant } from '@/lib/types/assistant'

interface DataContextType {
    assistants: Assistant[]
    setAssistants: (assistants: Assistant[]) => void
    addAssistant: (assistant: Assistant) => void
    removeAssistant: (id: string) => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export const DataProvider: React.FC<{ children: ReactNode }> = ({
    children,
}) => {
    const [assistants, setAssistants] = useState<Assistant[]>([
        {
            id: "1",
            name: "Asistente de Ventas",
            language: "Español",
            tone: "Profesional",
            responseLength: {
                short: 30,
                medium: 50,
                long: 20
            },
            audioEnabled: true,
            rules: "Eres un asistente especializado en ventas. Siempre sé cordial y enfócate en identificar necesidades del cliente antes de ofrecer productos."
        },
        {
            id: "2",
            name: "Soporte Técnico",
            language: "Inglés",
            tone: "Amigable",
            responseLength: {
                short: 20,
                medium: 30,
                long: 50
            },
            audioEnabled: false,
            rules: "Ayudas a resolver problemas técnicos de manera clara y paso a paso. Siempre confirma que el usuario haya entendido antes de continuar."
        }
    ])

    const addAssistant = (assistant: Assistant) => {
        setAssistants((prev) => {
            const exists = prev.some((a) => a.id === assistant.id)

            if (exists) {
                return prev.map((a) =>
                    a.id === assistant.id ? assistant : a
                )
            }

            return [...prev, assistant]
        })
    }

    const removeAssistant = (id: string) => {
        setAssistants((prev) =>
            prev.filter((assistant) => assistant.id !== id)
        )
    }

    return (
        <DataContext.Provider
            value={{
                assistants,
                setAssistants,
                addAssistant,
                removeAssistant,
            }}
        >
            {children}
        </DataContext.Provider>
    )
}

export const useData = (): DataContextType => {
    const context = useContext(DataContext)
    if (!context) {
        throw new Error('useData must be used within a DataProvider')
    }
    return context
}
