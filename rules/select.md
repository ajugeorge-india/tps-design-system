---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 84bf3caa2e94b609
sourceHash: adf063fe193f409d
---

# select

## Status

Approved by the product owner on 2026-12-29.

## Summary

Picks one option from a closed list. The closed control shows the current choice, and opening it shows
all the options. It suits a list that people know and that is short enough to read through.

The parts always go in this order: `Select`, `SelectTrigger` with `SelectValue`, then
`SelectContent`, `SelectGroup`, and `SelectItem`. Use `default` size in forms, and `sm` in
toolbars.

## Usage

### When to use

- A choice from about 4 to 15 known options, such as a role, a status, or a time zone in one region.
- Sorting or filtering a list by a fixed set of options.

### When not to use

- For on and off. Use `switch`.
- For free text. Use `input`.
- For 2 or 3 options in a form. Use `radio-group`, if it is in the index, so that people see them all.
- For more than about 15 options. Use `combobox`, if it is in the index, so that people can search.
- To choose several options at once.

## States

| State | What people see | How to set it |
|---|---|---|
| Empty | The placeholder in quiet text | `placeholder` on `SelectValue` |
| Chosen | The label of the option | `defaultValue` or `value`, with `items` on `Select` |
| Focused | The edge and a ring in the `--ring` color | Built in |
| Open | The list, placed so that the chosen option covers the control | Built in |
| Option pointed at | A quiet background | Built in |
| Option chosen | A check mark on the right | Built in |
| Option disabled | Half transparent. It cannot be picked | `disabled` on `SelectItem` |
| Invalid | A red edge and ring | `aria-invalid` on `SelectTrigger` |
| Disabled | Half transparent, with a "not allowed" cursor | `disabled` on `Select` |

## Import

```tsx
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `SelectTrigger` | `size` | `sm`, `default` (default) |

## Tokens used

`--foreground`, `--popover`, `--popover-foreground`, `--muted-foreground`, `--accent`, `--accent-foreground`, `--destructive`, `--border`, `--input`, `--ring`, `--radius-md`, `--radius-lg`, `--text-xs`, `--text-sm`, `--shadow-md`, `--border-width`.

## Rules

- **S1** **Must:** Pass `items` to `Select`, with a `value` and a `label` for each option. Without it, the closed control shows the raw value, such as `admin`, not "Administrator".
- **S2** **Must:** Put the `id` on `SelectTrigger`, and set `htmlFor` on the `FieldLabel` to it.
- **S3** **Must:** Put every `SelectItem` inside a `SelectGroup`. The group holds the space around the options.
- **S4** **Must:** Show the empty state with `placeholder` on `SelectValue`. Do not add an option such as "Choose one".
- **S5** **Must:** To show an error, set `aria-invalid` on `SelectTrigger` and `data-invalid` on `Field`.
- **S6** **Advice:** Preselect an option only when it is right for most people.
- **S7** **Advice:** In a form, set `className="w-full"` on `SelectTrigger`, so it lines up with other fields.

## Accessibility

- Arrow keys move, typing jumps to a match, Enter picks, and Escape closes. All of this is built in.
- Outside a field, give `SelectTrigger` an `aria-label`.

## Correct example

```tsx
import { Field, FieldLabel } from "@/components/ui/field"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const roles = [
  { value: "viewer", label: "Viewer" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Administrator" },
]

export default function Example() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="role">Role</FieldLabel>
      <Select items={roles} name="role">
        <SelectTrigger id="role" className="w-full">
          <SelectValue placeholder="Choose a role" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {roles.map((role) => (
              <SelectItem key={role.value} value={role.value}>
                {role.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  )
}
```

## Incorrect example

No `items`, so the control shows `admin` after a choice, and a fake first option:

```tsx
<Select>
  <SelectTrigger><SelectValue /></SelectTrigger>
  <SelectContent>
    <SelectItem value="">Choose one</SelectItem>
    <SelectItem value="admin">Administrator</SelectItem>
  </SelectContent>
</Select>
```

Pass `items`, use `placeholder`, and wrap the options in `SelectGroup`.
