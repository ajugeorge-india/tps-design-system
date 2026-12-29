---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# combobox

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Lets people find an option by typing. The list gets shorter with each letter, so a long list stays
easy to use.

With `multiple`, the chosen options stay in the box as chips that can be removed.

## Usage

### When to use

- A list with more than about ten options, such as countries or people.
- Picking several options from a long list.

### When not to use

- For a short list. Use `select`, or `radio-group` for up to five options.
- For free text. Use `input`.
- To run actions. Use `command`.

## States

| State | What people see | How to set it |
|---|---|---|
| Empty | The placeholder | `placeholder` on `ComboboxInput` |
| Open | The list below the box, with the first letters typed in the box | Built in, on typing or pressing the arrow |
| Chosen | A check beside the option in the list | `value` and `onValueChange` on `Combobox` |
| Nothing found | A short sentence | `ComboboxEmpty` |
| Disabled | Half transparent | `disabled` on both `Combobox` and `ComboboxInput` |
| Invalid | A red edge and ring | `aria-invalid` on `ComboboxInput`, with `data-invalid` on `Field` |

## Import

```tsx
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"
```

## Variants and sizes

None.

## Tokens used

`--foreground`, `--popover`, `--popover-foreground`, `--muted`, `--muted-foreground`, `--accent`, `--accent-foreground`, `--destructive`, `--border`, `--input`, `--ring`, `--radius-sm`, `--radius-md`, `--radius-lg`, `--text-xs`, `--text-sm`, `--spacing`, `--shadow-md`, `--border-width`.

## Rules

- **CX1** **Proposed must:** Pass all options as `items` to `Combobox`, and give `ComboboxList` a function that draws one. The filter needs both.
- **CX2** **Proposed must:** Always include `ComboboxEmpty`, with a sentence such as "No city found."
- **CX3** **Proposed must:** Put the `id` on `ComboboxInput`, and set `htmlFor` on `FieldLabel` to it.
- **CX4** **Proposed must:** For several choices, use `multiple` with `ComboboxChips`, and pass the anchor from `useComboboxAnchor` to both `ComboboxChips` and `ComboboxContent`.
- **CX5** **Advice:** Add `showClear` when the field may be left empty.

## Accessibility

- The arrow keys move in the list, Enter picks, and Escape closes it. All of this is built in.
- With chips, Backspace in an empty box removes the last one.

## Correct example

```tsx
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { Field, FieldLabel } from "@/components/ui/field"

const cities = ["Amsterdam", "Berlin", "Copenhagen", "Dublin", "Lisbon", "Madrid"]

export default function Example() {
  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="city">City</FieldLabel>
      <Combobox items={cities}>
        <ComboboxInput id="city" placeholder="Find a city" />
        <ComboboxContent>
          <ComboboxEmpty>No city found.</ComboboxEmpty>
          <ComboboxList>
            {(city: string) => (
              <ComboboxItem key={city} value={city}>
                {city}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  )
}
```

## Incorrect example

Options written by hand, so typing does not filter them:

```tsx
<Combobox>
  <ComboboxInput />
  <ComboboxContent>
    <ComboboxList>
      <ComboboxItem value="berlin">Berlin</ComboboxItem>
    </ComboboxList>
  </ComboboxContent>
</Combobox>
```

Pass `items`, draw them with a function, and add `ComboboxEmpty` and a label.
