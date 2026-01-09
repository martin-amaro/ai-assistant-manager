import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return <div>
    <Card>
        <CardHeader>
          <CardTitle>Asistentes IA+</CardTitle>
          <CardDescription>Card Description</CardDescription>
          <CardAction>
            Y
          </CardAction>
        </CardHeader>
        <CardContent>
          X
        </CardContent>
        <CardFooter>
          <p>Card Footer</p>
        </CardFooter>
      </Card>
  </div>
}
