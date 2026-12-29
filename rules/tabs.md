---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: b9db9d90533b5c36
sourceHash: d94e4c51f93b7051
---

# tabs

## Status

Approved by the product owner on 2026-12-29.

## Summary

Shows one of a few related views in the same place. All the names stay visible in a row, so people
see at once what there is, and they look at one view at a time.

The views are equal parts of one thing. They are not steps, and none is more important than the
others. Each name is one to three words, and all the names have the same form, such as "Overview",
"Files", and "Members".

| Where | What to use |
|---|---|
| Inside a page or card | The `default` variant |
| The main tabs of a page | The `line` variant. The address of the page changes with the tab, as in T6 |
| Beside the content, when there is room | `orientation="vertical"` |

## Usage

### When to use

- Related views of one thing, such as Overview, Files, and Members of a project.
- A page about one item with different kinds of content, such as Description, Reviews, and Details.
- Settings or a profile with a few parts, such as Profile and Security.
- Two ways to see the same content, such as Edit and Preview.
- A part of an overview page where one view at a time is enough.

### When not to use

- When people need to compare the views. Show them together.
- For steps in order. Use a page for each step.
- For more than about 7 views. Use links at the side.
- For content that has nothing to do with the other views. Give it its own place.
- Inside other tabs.

## States

| State | What people see | How to set it |
|---|---|---|
| Selected | `default`: a raised surface behind the name. `line`: a line under it. Its view is shown | `defaultValue`, or `value` with `onValueChange`, on `Tabs` |
| Not selected | Quieter text. Its view is not on the page, unless it has `keepMounted` | Built in |
| Hover | The text turns to its full color | Built in |
| Focused | A ring in the `--ring` color. The view does not change until Enter or Space is pressed | Built in |
| Disabled | Half transparent. Arrow keys still reach it, but it cannot be opened | `disabled` on `TabsTrigger` |

## Import

```tsx
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  tabsListVariants,
} from "@/components/ui/tabs"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Tabs` | `orientation` | `horizontal` (default), `vertical` |
| `TabsList` | `variant` | `default` (default), `line` |

## Tokens used

`--background`, `--foreground`, `--muted`, `--muted-foreground`, `--input`, `--ring`, `--radius-md`, `--radius-lg`, `--text-sm`, `--shadow-sm`, `--border-width`.

## Rules

- **T1** **Must:** Give each `TabsTrigger` a `TabsContent` with the same `value`, and set `defaultValue` or `value` on `Tabs`.
- **T2** **Must:** Set `keepMounted` on every `TabsContent` that holds form fields. Without it, typed text is lost when someone changes tab.
- **T3** **Must:** Give `TabsList` an `aria-label` that says what the tabs are about.
- **T4** **Must:** Give each tab with a form its own Save button. Do not make one button save fields in a tab that is hidden.
- **T5** **Must:** Do not put tabs inside tabs.
- **T6** **Must:** When tabs hold the main content of a page, such as "Inbox" and "Archived", change the address with the tab, so that people can link to a view and use the Back button. Use the router of the project, or `history` as in the second example. Tabs inside a card or form do not need this.
- **T7** **Must:** Do not use more than 7 tabs. Use links at the side instead.
- **T8** **Advice:** Use 2 to 5 tabs. Give each a name of one to three words, in the same form as the others.
- **T9** **Advice:** Use the `default` variant. Use `line` for the main tabs of a page.

## Accessibility

- Arrow keys move between tabs, Enter or Space opens one, and Tab moves into the content. This is built in.

## Correct example

```tsx
import { useEffect, useState } from "react"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Example() {
  return (
    <Tabs defaultValue="profile" className="max-w-md">
      <TabsList aria-label="Account settings">
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
      </TabsList>
      <TabsContent value="profile" keepMounted>
        <Field>
          <FieldLabel htmlFor="display-name">Display name</FieldLabel>
          <Input id="display-name" autoComplete="nickname" />
        </Field>
      </TabsContent>
      <TabsContent value="security">Two-step sign-in is on.</TabsContent>
    </Tabs>
  )
}

// The main tabs of a page. The address changes with the tab, such as ?tab=files.
const views = ["overview", "files", "members"]

function viewFromAddress() {
  const view = new URLSearchParams(location.search).get("tab")
  return view && views.includes(view) ? view : views[0]
}

export function PageTabs() {
  const [view, setView] = useState(viewFromAddress)

  useEffect(() => {
    const onBack = () => setView(viewFromAddress())
    window.addEventListener("popstate", onBack)
    return () => window.removeEventListener("popstate", onBack)
  }, [])

  function change(next: string) {
    const address = new URL(location.href)
    address.searchParams.set("tab", next)
    history.pushState(null, "", address)
    setView(next)
  }

  return (
    <Tabs value={view} onValueChange={(next) => change(String(next))}>
      <TabsList variant="line" aria-label="Project">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="files">Files</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">12 files, updated today.</TabsContent>
      <TabsContent value="files">The files of the project.</TabsContent>
      <TabsContent value="members">The people in the project.</TabsContent>
    </Tabs>
  )
}
```

## Incorrect example

Fields that lose their text, and a list with no name:

```tsx
<Tabs defaultValue="profile">
  <TabsList><TabsTrigger value="profile">Profile</TabsTrigger></TabsList>
  <TabsContent value="profile"><Input /></TabsContent>
</Tabs>
```

Add `keepMounted` to the content and an `aria-label` to the list.
