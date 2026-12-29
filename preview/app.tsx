import { useEffect, useState, type ComponentType } from "react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

type Page = { default: ComponentType }
// A file without a default export is a part of a screen, such as the app shell.
const pages = (files: Record<string, unknown>) =>
  Object.entries(files as Record<string, Partial<Page>>).flatMap(([path, page]) =>
    page.default ? [{ name: path.split("/").pop()!.replace(".tsx", ""), Page: page.default }] : []
  )
const demos = pages(import.meta.glob("./demos/*.tsx", { eager: true }))
const screens = pages(import.meta.glob("../screens/*.tsx", { eager: true }))
// A layout has a name of its own, and no default export.
const layouts = Object.entries(
  import.meta.glob("../layouts/*.tsx", { eager: true }) as Record<string, Record<string, ComponentType>>
).map(([path, file]) => ({
  name: path.split("/").pop()!.replace(".tsx", ""),
  Page: Object.values(file)[0],
}))

// Shows every component. An address that ends with ?screen=name or ?layout=name shows only that.
export function App() {
  const [dark, setDark] = useState(() => new URLSearchParams(location.search).has("dark"))
  const wanted = new URLSearchParams(location.search)
  const screen =
    screens.find((s) => s.name === wanted.get("screen")) ??
    layouts.find((l) => l.name === wanted.get("layout"))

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
        {layouts.length > 0 && (
          <nav aria-label="Layouts" className="flex flex-wrap gap-4 text-sm">
            {layouts.map((l) => (
              <a key={l.name} href={`?layout=${l.name}`} className="underline">
                {l.name}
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
