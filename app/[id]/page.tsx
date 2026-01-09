import AssistantPage from "./components/AssistantPage"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return <AssistantPage id={id} />
}
