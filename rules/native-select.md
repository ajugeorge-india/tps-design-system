---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# native-select

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Lets people choose one option from the browser's own list. On a phone, it opens the large list that
people know from other apps.

Use `default` in forms, and `sm` in toolbars.

## Usage

### When to use

- A simple form that is used mostly on phones.
- A page that must work before its scripts have loaded.

### When not to use

- When options need icons or descriptions. Use `select`.
- For a long list that people search. Use `combobox`.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | The chosen option with an arrow | Nothing to do |
| Not chosen | A first option such as "Choose a country" | `<NativeSelectOption value="">` |
| Disabled | Half transparent | `disabled`, with `data-disabled` on `Field` |
| Invalid | A red edge and ring | `aria-invalid`, with `data-invalid` on `Field` |

## Import

```tsx
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `NativeSelect` | `size` | `sm`, `default` (default) |

## Tokens used

`--primary`, `--primary-foreground`, `--muted-foreground`, `--destructive`, `--input`, `--ring`, `--radius-md`, `--radius-lg`, `--text-sm`, `--border-width`.

## Rules

- **NS1** **Proposed must:** Use `NativeSelectOption` and `NativeSelectOptGroup` for the options.
- **NS2** **Proposed must:** Read the value from the event in `onChange`, as with a normal `select` element. There is no `onValueChange`.
- **NS3** **Proposed must:** Put it in a `Field`, with the `id` on `NativeSelect` and `htmlFor` on `FieldLabel`.
- **NS4** **Proposed must:** Use either this or `select` for the same kind of field in one product, not both.
- **NS5** **Advice:** Set `autoComplete`, such as `country`, so that the browser can fill it in.

## Accessibility

- Everything works as the browser does it, including typing a letter to jump.

## Correct example

```tsx
import { Field, FieldLabel } from "@/components/ui/field"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

export default function Example() {
  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="country">Country</FieldLabel>
      <NativeSelect id="country" name="country" autoComplete="country" defaultValue="">
        <NativeSelectOption value="" disabled>
          Choose a country
        </NativeSelectOption>
        <NativeSelectOption value="HR">Croatia</NativeSelectOption>
        <NativeSelectOption value="PT">Portugal</NativeSelectOption>
      </NativeSelect>
    </Field>
  )
}
```

## Incorrect example

The event of the other select, and no label:

```tsx
<NativeSelect onValueChange={setCountry}>
  <option>Croatia</option>
</NativeSelect>
```

Use `onChange`, `NativeSelectOption` with a `value`, and a `FieldLabel`.
