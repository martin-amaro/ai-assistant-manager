import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex font-sans">
      <div className="w-full flex justify-between items-center">
        <h1 className="text-2xl font-bold">Asistentes IA</h1>
        <Button variant={"outline"}>
          Agregar
          <PlusIcon />
          </Button>
      </div>
    </div>
  );
}
