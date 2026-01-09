'use client'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { useData } from '@/context/DataContext'
import { useRouter } from 'next/navigation'
import { Trash } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

export const DeleteButton = ({ assistant, redirect }: { assistant: any, redirect?: boolean }) => {
  const [open, setOpen] = useState(false);
  const { removeAssistant } = useData();
  const router = useRouter();

  const handleDelete = () => {
    removeAssistant(assistant.id);
    if (redirect) {
      router.push('/');
    }
    setOpen(false);
    toast.success('Asistente eliminado correctamente');

  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon" title="Eliminar asistente">
          <Trash className="h-4 w-4" />
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Confirmar eliminación</DialogTitle>
          <DialogDescription>
            ¿Estás seguro de que deseas eliminar este asistente?
            <br />
            Esta acción no se puede deshacer.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
          >
            Cancelar
          </Button>

          <Button
            variant="destructive"
            onClick={handleDelete}
          >
            Eliminar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
