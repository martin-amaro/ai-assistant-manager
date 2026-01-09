'use client'

import { useEffect, useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'
import { Checkbox } from '@/components/ui/checkbox'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Stepper } from './Stepper'
import { Assistant } from '@/lib/types/assistant'
import { AlertCircle } from 'lucide-react'
import { useData } from '@/context/DataContext'
import { toast } from 'sonner'

interface AssistantDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    initialData?: Assistant | null
}

const EMOJI_OPTIONS = ['🤖', '💬', '💼', '🧠', '🌟', '💡', '🚀', '🎨']

const INITIAL_FORM_STATE: Assistant = {
    id: '',
    name: '',
    icon: '',
    language: '',
    tone: '',
    responseLength: { short: 0, medium: 0, long: 0 },
    audioEnabled: false,
    rules: '',
}

const useFormValidation = (form: Assistant, touched: Record<string, boolean>, step: number) => {
    const [errors, setErrors] = useState<Record<string, string>>({})

    useEffect(() => {
        const newErrors: Record<string, string> = {}

        if (touched.name) {
            if (!form.name.trim()) {
                newErrors.name = 'El nombre es obligatorio'
            } else if (form.name.trim().length < 3) {
                newErrors.name = 'El nombre debe tener al menos 3 caracteres'
            }
        }

        if (touched.language && !form.language) {
            newErrors.language = 'Selecciona un idioma'
        }

        if (touched.tone && !form.tone) {
            newErrors.tone = 'Selecciona un tono'
        }

        if (step === 2 && touched.responseLength) {
            const total = form.responseLength.short + form.responseLength.medium + form.responseLength.long
            if (total === 0) {
                newErrors.responseLength = 'Define el porcentaje de longitud de respuestas'
            } else if (total !== 100) {
                newErrors.responseLength = `La suma debe ser 100% (actualmente: ${total}%)`
            }
        }

        setErrors(newErrors)
    }, [form, touched, step])

    return errors
}

const EmojiSelector = ({ value, onChange }: { value: string | undefined; onChange: (emoji: string) => void }) => (
    <div className="space-y-2">
        <Label>Icono del asistente</Label>
        <Popover>
            <PopoverTrigger asChild>
                <button
                    type="button"
                    className="w-16 h-16 rounded-lg border-2 border-gray-300 hover:border-gray-400 transition-colors flex items-center justify-center text-4xl bg-white hover:bg-gray-50"
                >
                    {value || <span className="text-gray-400 text-xs">Sin icono</span>}
                </button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-2">
                <div className="grid grid-cols-5 gap-1">
                    <button
                        type="button"
                        onClick={() => onChange('')}
                        className={`text-xl p-2 rounded-md border transition-all hover:scale-110 flex items-center justify-center ${value === '' ? 'border-blue-500 bg-blue-50' : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                            }`}
                        title="Sin icono"
                    >
                        🚫
                    </button>
                    {EMOJI_OPTIONS.map((emoji) => (
                        <button
                            key={emoji}
                            type="button"
                            onClick={() => onChange(emoji)}
                            className={`text-2xl rounded-md border transition-all hover:scale-110 ${value === emoji ? 'border-blue-500 bg-blue-50' : 'border-transparent hover:border-gray-300 hover:bg-gray-50'
                                }`}
                        >
                            {emoji}
                        </button>
                    ))}
                </div>
            </PopoverContent>
        </Popover>
        <p className="text-sm text-gray-600">Haz clic para {value ? 'cambiar' : 'seleccionar'} el icono</p>
    </div>
)

const FormField = ({
    id,
    label,
    required,
    error,
    touched,
    children,
}: {
    id: string
    label: string
    required?: boolean
    error?: string
    touched?: boolean
    children: React.ReactNode
}) => (
    <div className="space-y-2">
        <Label htmlFor={id}>
            {label} {required && <span className="text-red-500">*</span>}
        </Label>
        {children}
        {error && touched && <p className="text-sm text-red-500">{error}</p>}
    </div>
)

const ResponseLengthInputs = ({
    values,
    onChange,
}: {
    values: { short: number; medium: number; long: number }
    onChange: (field: 'short' | 'medium' | 'long', value: number) => void
}) => {
    const fields = [
        { key: 'short' as const, label: 'Cortas' },
        { key: 'medium' as const, label: 'Medias' },
        { key: 'long' as const, label: 'Largas' },
    ]

    return (
        <div className="grid grid-cols-3 gap-3">
            {fields.map(({ key, label }) => (
                <div key={key} className="space-y-1">
                    <Label htmlFor={key} className="text-xs">
                        {label}
                    </Label>
                    <div className="relative">
                        <Input
                            id={key}
                            type="number"
                            min="0"
                            max="100"
                            placeholder="0"
                            value={values[key] || ''}
                            onChange={(e) => onChange(key, Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                            className="pr-8"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">%</span>
                    </div>
                </div>
            ))}
        </div>
    )
}

const ProgressBar = ({ short, medium, long }: { short: number; medium: number; long: number }) => (
    <div className="h-2 bg-gray-200 rounded-full overflow-hidden flex">
        {short > 0 && <div className="bg-blue-500 transition-all" style={{ width: `${short}%` }} />}
        {medium > 0 && <div className="bg-green-500 transition-all" style={{ width: `${medium}%` }} />}
        {long > 0 && <div className="bg-purple-500 transition-all" style={{ width: `${long}%` }} />}
    </div>
)

export const AssistantDialog = ({ open, onOpenChange, initialData }: Omit<AssistantDialogProps, 'onSubmit'>) => {
    const [step, setStep] = useState<1 | 2>(1);
    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [form, setForm] = useState<Assistant>(INITIAL_FORM_STATE);

    const { addAssistant } = useData();
    const errors = useFormValidation(form, touched, step);

    useEffect(() => {
        if (initialData) {
            setForm({ ...initialData, icon: initialData.icon || '' });
        } else if (open) {
            setForm(INITIAL_FORM_STATE);
        }
        setStep(1);
        setTouched({});
    }, [initialData, open])

    const markAsTouched = (field: string) => setTouched((prev) => ({ ...prev, [field]: true }));

    const updateForm = (updates: Partial<Assistant>) => setForm((prev) => ({ ...prev, ...updates }));

    const canProceed = (currentStep: 1 | 2) => {
        if (currentStep === 1) {
            return form.name.trim().length >= 3 && form.language && form.tone;
        }
        const total = form.responseLength.short + form.responseLength.medium + form.responseLength.long
        return total === 100;;
    }

    const handleNext = () => {
        setTouched({ name: true, language: true, tone: true })
        if (canProceed(1)) {
            setStep(2);
            setTouched((prev) => ({ ...prev, responseLength: false }));
        }
    }

    const handleSubmit = () => {
        setTouched((prev) => ({ ...prev, responseLength: true }));
        if (!canProceed(2)) return;

        const assistantData = {
            ...form,
            id: form.id || crypto.randomUUID()
        };

        addAssistant(assistantData);
        toast.success(initialData ? 'Asistente actualizado correctamente' : 'Asistente creado correctamente');
        onOpenChange(false);
    }


    const totalPercentage = form.responseLength.short + form.responseLength.medium + form.responseLength.long

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>{initialData ? 'Editar asistente' : 'Nuevo asistente'}</DialogTitle>
                </DialogHeader>

                <Stepper currentStep={step} />

                {step === 1 && (
                    <div className="space-y-5">
                        <FormField id="name" label="Nombre del asistente" required error={errors.name} touched={touched.name}>
                            <Input
                                id="name"
                                placeholder="Ej: Asistente de ventas"
                                value={form.name}
                                onChange={(e) => updateForm({ name: e.target.value })}
                                onBlur={() => markAsTouched('name')}
                                className={errors.name && touched.name ? 'border-red-500' : ''}
                            />
                        </FormField>

                        <EmojiSelector value={form.icon} onChange={(icon) => updateForm({ icon })} />

                        <FormField id="language" label="Idioma" required error={errors.language} touched={touched.language}>
                            <Select
                                value={form.language}
                                onValueChange={(language) => {
                                    updateForm({ language })
                                    markAsTouched('language')
                                }}
                            >
                                <SelectTrigger id="language" className={errors.language && touched.language ? 'border-red-500' : 'w-full'}>
                                    <SelectValue placeholder="Selecciona un idioma" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="es">Español</SelectItem>
                                    <SelectItem value="en">Inglés</SelectItem>
                                    <SelectItem value="pt">Portugués</SelectItem>
                                </SelectContent>
                            </Select>
                        </FormField>

                        <FormField id="tone" label="Tono de comunicación" required error={errors.tone} touched={touched.tone}>
                            <Select
                                value={form.tone}
                                onValueChange={(tone) => {
                                    updateForm({ tone })
                                    markAsTouched('tone')
                                }}
                            >
                                <SelectTrigger id="tone" className={errors.tone && touched.tone ? 'border-red-500' : 'w-full'}>
                                    <SelectValue placeholder="Selecciona un tono" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="formal">Formal</SelectItem>
                                    <SelectItem value="casual">Casual</SelectItem>
                                    <SelectItem value="professional">Profesional</SelectItem>
                                    <SelectItem value="friendly">Amigable</SelectItem>
                                </SelectContent>
                            </Select>
                        </FormField>

                        <div className="flex justify-end pt-2">
                            <Button onClick={handleNext} disabled={!canProceed(1)}>
                                Siguiente
                            </Button>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-5">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <Label>
                                    Distribución de longitud de respuestas <span className="text-red-500">*</span>
                                </Label>
                                <span
                                    className={`text-sm font-medium ${totalPercentage === 100 ? 'text-green-600' : totalPercentage > 100 ? 'text-red-600' : 'text-gray-500'
                                        }`}
                                >
                                    {totalPercentage}%
                                </span>
                            </div>
                            <p className="text-sm text-gray-600">Define qué porcentaje de respuestas serán cortas, medias o largas (debe sumar 100%)</p>

                            <ResponseLengthInputs
                                values={form.responseLength}
                                onChange={(field, value) => {
                                    updateForm({ responseLength: { ...form.responseLength, [field]: value } })
                                    markAsTouched('responseLength')
                                }}
                            />

                            <ProgressBar short={form.responseLength.short} medium={form.responseLength.medium} long={form.responseLength.long} />

                            {errors.responseLength && touched.responseLength && (
                                <Alert variant="destructive">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertDescription>{errors.responseLength}</AlertDescription>
                                </Alert>
                            )}
                        </div>

                        <div className="flex items-start gap-3 p-4 rounded-lg border bg-gray-50">
                            <Checkbox id="audio" checked={form.audioEnabled} onCheckedChange={(checked) => updateForm({ audioEnabled: Boolean(checked) })} />
                            <div className="space-y-1">
                                <Label htmlFor="audio" className="cursor-pointer font-medium">
                                    Habilitar respuestas de audio
                                </Label>
                                <p className="text-sm text-gray-600">El asistente podrá responder con mensajes de voz cuando sea apropiado</p>
                            </div>
                        </div>

                        <div className="flex justify-between pt-2">
                            <Button variant="outline" onClick={() => setStep(1)}>
                                Atrás
                            </Button>
                            <Button onClick={handleSubmit} disabled={!canProceed(2)}>
                                {initialData ? 'Guardar cambios' : 'Crear asistente'}
                            </Button>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    )
}