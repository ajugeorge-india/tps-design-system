---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# questionnaire

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Asks a set of questions one at a time, with buttons to go back, skip, and go on. It keeps a longer
set of questions easy to answer.

## Usage

### When to use

- Getting to know a new customer in a few questions.
- Questions from an assistant before it starts a task.

### When not to use

- For a normal form, where people see all fields at once. Use `field`.
- For one question. Use `radio-group` or `alert-dialog`.

## States

| State | What people see | How to set it |
|---|---|---|
| Current question | One question with its answers | Built in |
| Chosen | The answer has a quiet surface and a filled mark | Built in |
| Not answered | A message below the answers when someone goes on | `required` on `QuestionnaireItem`, with `QuestionnaireError` |
| Disabled answer | Half transparent | `disabled` on `QuestionnaireChoice` |
| Last question | The button sends the answers | `QuestionnaireSubmit`. It takes the place of `QuestionnaireNext` |

## Import

```tsx
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
```

## Variants and sizes

`QuestionnairePrevious` also takes `variant` and `size` from `Button`.
`QuestionnaireSkip` also takes `variant` and `size` from `Button`.
`QuestionnaireNext` also takes `variant` and `size` from `Button`.
`QuestionnaireSubmit` also takes `variant` and `size` from `Button`.

## Tokens used

`--background`, `--primary`, `--primary-foreground`, `--muted`, `--muted-foreground`, `--destructive`, `--input`, `--ring`, `--radius`, `--radius-md`, `--radius-lg`, `--font-heading`, `--font-mono`, `--text-xs`, `--text-sm`, `--text-base`, `--border-width`.

## Rules

- **QU1** **Proposed must:** Give each `QuestionnaireItem` its own `name`. The answers are sent under these names.
- **QU2** **Proposed must:** Include `QuestionnaireTitle` in each item, and write it as a question.
- **QU3** **Proposed must:** Put `QuestionnairePrevious`, `QuestionnaireNext`, and `QuestionnaireSubmit` in `QuestionnaireActions`. Each shows only when it is needed.
- **QU4** **Proposed must:** For a required question, add `QuestionnaireError` with a sentence that says what to do.
- **QU5** **Proposed must:** Set `multiple` on an item when several answers are allowed, and say so in `QuestionnaireDescription`.
- **QU6** **Advice:** Show `QuestionnaireProgress`, so that people know how many questions are left.
- **QU7** **Advice:** Ask at most about seven questions.
- **QU8** **Advice:** Add `QuestionnaireSkip` when a question may stay open.

## Accessibility

- With `shortcuts="numbers"`, the number keys pick an answer, and the numbers are shown beside the answers.

## Correct example

```tsx
import { Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoices, QuestionnaireError, QuestionnaireInput, QuestionnaireItem, QuestionnaireNext, QuestionnairePrevious, QuestionnaireProgress, QuestionnaireSubmit, QuestionnaireTitle } from "@/components/ui/questionnaire"

export default function Example() {
  return (
    <Questionnaire
      className="max-w-md"
      onSubmit={(event) => {
        event.preventDefault()
        console.log(Object.fromEntries(new FormData(event.currentTarget)))
      }}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="team" required>
        <QuestionnaireTitle>How big is your team?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="small">Up to 10 people</QuestionnaireChoice>
          <QuestionnaireChoice value="large">More than 10 people</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>Choose one to go on.</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="goal">
        <QuestionnaireTitle>What do you want to do first?</QuestionnaireTitle>
        <QuestionnaireInput placeholder="Such as send an invoice" />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}
```

## Incorrect example

Questions without names, and no way to send the answers:

```tsx
<Questionnaire>
  <QuestionnaireItem>
    <QuestionnaireChoice>Small</QuestionnaireChoice>
  </QuestionnaireItem>
</Questionnaire>
```

Add a `name`, a `value` for each answer, a title, and `QuestionnaireActions`.
