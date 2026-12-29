import { useEffect, useState, type ComponentType } from "react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

type Page = { default: ComponentType }
const pages = (files: Record<string, unknown>) =>
  Object.entries(files as Record<string, Page>).map(([path, page]) => ({
    name: path.split("/").pop()!.replace(".tsx", ""),
    Page: page.default,
  }))
const demos = pages(import.meta.glob("./demos/*.tsx", { eager: true }))
const screens = pages(import.meta.glob("../screens/*.tsx", { eager: true }))

// Shows every component, or one screen when the address ends with ?screen=name.
export function App() {
  const [dark, setDark] = useState(() => new URLSearchParams(location.search).has("dark"))
  const wanted = new URLSearchParams(location.search).get("screen")
  const screen = screens.find((s) => s.name === wanted)

  // Dialogs and select lists are drawn outside this element, so dark mode goes on <html>.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
  }, [dark])

  if (screen) return <screen.Page />
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between gap-4 px-6 py-4">
        <h1 className="font-heading text-xl font-semibold">Design system</h1>
        <Button variant="outline" onClick={() => setDark(!dark)}>
          {dark ? "Light mode" : "Dark mode"}
        </Button>
      </header>
      <Separator />
      <main className="flex flex-col gap-10 p-6">
        {screens.length > 0 && (
          <nav aria-label="Screens" className="flex flex-wrap gap-4 text-sm">
            {screens.map((s) => (
              <a key={s.name} href={`?screen=${s.name}`} className="underline">
                {s.name}
              </a>
            ))}
          </nav>
        )}
        {demos.map(({ name, Page }) => (
          <section key={name} id={name} aria-label={name} className="flex min-w-0 flex-col gap-4">
            <h2 className="font-heading text-lg font-semibold">{name}</h2>
            <Page />
          </section>
        ))}
      </main>
    </div>
  )
}
