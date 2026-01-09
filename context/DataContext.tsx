'use client'

import React, {
    createContext,
    useContext,
    useEffect,
    useState,
    ReactNode,
} from 'react'
import { Assistant } from '@/lib/types/assistant'

interface DataContextType {
    assistants: Assistant[]
    setAssistants: (assistants: Assistant[]) => void
    addAssistant: (assistant: Assistant) => void
    removeAssistant: (id: string) => void
    getAssistantById: (id: string) => Assistant | undefined
}

const DataContext = createContext<DataContextType | undefined>(undefined)

const STORAGE_KEY = 'assistants'

const DEFAULT_ASSISTANTS: Assistant[] = [
    {
        id: '1',
        name: 'Asistente de Ventas',
        language: 'es',
        tone: 'professional',
        icon: '💼',
        responseLength: {
            short: 30,
            medium: 50,
            long: 20,
        },
        audioEnabled: true,
        rules:
            'Eres un asistente especializado en ventas. Siempre sé cordial y enfócate en identificar necesidades del cliente antes de ofrecer productos.',
    },
    {
        id: '2',
        name: 'Soporte Técnico',
        language: 'en',
        tone: 'friendly',
        responseLength: {
            short: 20,
            medium: 30,
            long: 50,
        },
        audioEnabled: false,
        rules:
            'Ayudas a resolver problemas técnicos de manera clara y paso a paso. Siempre confirma que el usuario haya entendido antes de continuar.',
    },
]

export const DataProvider: React.FC<{ children: ReactNode }> = ({
    children,
}) => {
    const [assistants, setAssistants] = useState<Assistant[]>([])

    /**
     * 🔹 Cargar desde localStorage al montar
     */
    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY)

        if (stored) {
            setAssistants(JSON.parse(stored))
        } else {
            setAssistants(DEFAULT_ASSISTANTS)
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(DEFAULT_ASSISTANTS)
            )
        }
    }, [])

    /**
     * 🔹 Guardar en localStorage cada vez que cambie assistants
     */
    useEffect(() => {
        if (assistants.length > 0) {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(assistants)
            )
        }
    }, [assistants])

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

    const getAssistantById = (
        id: string
    ): Assistant | undefined => {
        return assistants.find(
            (assistant) => assistant.id === id
        )
    }

    return (
        <DataContext.Provider
            value={{
                assistants,
                setAssistants,
                addAssistant,
                removeAssistant,
                getAssistantById,
            }}
        >
            {children}
        </DataContext.Provider>
    )
}

export const useData = (): DataContextType => {
    const context = useContext(DataContext)
    if (!context) {
        throw new Error(
            'useData must be used within a DataProvider'
        )
    }
    return context
}
