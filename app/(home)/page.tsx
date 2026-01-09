'use client'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { AssistantList } from "./components/AssistantList";
import { NewButton } from "./components/NewButton";
import { useData } from "@/context/DataContext";

export default function Home() {

  const { assistants } = useData();

  return (
    <div className=" font-sans">
      <Card>
        <CardHeader>
          <CardTitle>Asistentes IA</CardTitle>
          <CardDescription>
            Gestiona tus asistentes de inteligencia artificial personalizados.
          </CardDescription>
          {
            assistants.length > 0 && (
              <CardAction>
                <NewButton />
              </CardAction>
            )
          }

        </CardHeader>
        <CardContent>
          <AssistantList />
        </CardContent>
      </Card>

    </div>
  );
}
