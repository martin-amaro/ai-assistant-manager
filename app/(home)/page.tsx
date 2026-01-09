import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { PlusIcon } from "lucide-react";
import Image from "next/image";
import { AssistantList } from "./components/AssistantList";

export default function Home() {
  return (
    <div className=" font-sans">
      <Card>
        <CardHeader>
          <CardTitle>Asistentes IA+</CardTitle>
          <CardDescription>Card Description</CardDescription>
          <CardAction>
            <Button variant={"outline"}>
              Agregar
              <PlusIcon />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <AssistantList/>
        </CardContent>
        <CardFooter>
          <p>Card Footer</p>
        </CardFooter>
      </Card>

    </div>
  );
}
