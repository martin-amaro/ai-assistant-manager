export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <>
      <div>ID en layout: {id}</div>
      {children}
    </>
  )
}
