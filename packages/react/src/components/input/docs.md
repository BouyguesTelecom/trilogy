---
slug: input
name: Input
family: Forms
familyOrder: 6
order: 20
description: Edits a single line of text, alone or with add-ons and requirements.
---

## Examples

### Basic

Set `label` to show a label above the input. On Web it is linked to the input, so a click on it focuses the input and it names the input.

```tsx
<Input label="Email" type="email" autoComplete="email" />
```

### Sample and help

`sample` adds an example below the visible label. `help` adds text or a custom node below the input; string help is linked as an accessible description on Web and becomes the Native hint unless `accessibilityHint` is supplied.

```tsx
<Input label="Email" sample="name@example.com" help="Use your work address." />
```

### In a field

Inside a `Field`, name the input with a `FieldLabel` and its `id` instead of `label`, and add a description or an error.

```tsx
<Field>
  <FieldLabel htmlFor="input-email">Email</FieldLabel>
  <Input
    id="input-email"
    type="email"
    accessibilityLabel="Email"
    autoComplete="email"
  />
  <FieldDescription>We only write to you about your order.</FieldDescription>
</Field>
```

### Prefix and suffix

Use `addOnStart` and `addOnEnd` for content inside the input control. Interactive add-ons need their own accessible name.

```tsx
<Input
  accessibilityLabel="Amount"
  type="number"
  addOnStart="€"
  addOnEnd="EUR"
  step={0.5}
/>
```

### Validation

Connect the visible error to the input on Web and give Native an accessible hint.

```tsx
<Field>
  <FieldLabel htmlFor="input-name">Name</FieldLabel>
  <Input
    id="input-name"
    accessibilityLabel="Name"
    status="error"
    describedBy="name-error"
    accessibilityHint="Enter your name."
  />
  <FieldError id="name-error">Enter your name.</FieldError>
</Field>
```

### Required

With a `label`, `required` adds an accent asterisk at the end of the label. The asterisk is hidden from assistive technologies, which get the required state from the input itself.

```tsx
<Input label="Email" type="email" required />
```

### Formatting

`formatPattern` formats the text on every change, and the `value` and `defaultValue` that are shown. `onChange` receives the formatted text and the original event.

```tsx
<Input
  label="Phone"
  type="tel"
  defaultValue="0612345678"
  formatPattern={(text) =>
    text
      .replace(/\D/g, "")
      .replace(/(.{2})/g, "$1 ")
      .trim()
  }
/>
```

### Submit and keyboard

`onSubmit` receives the text when the user presses Enter on Web or the action key of the keyboard on Native. `enterKeyHint` labels that key, and `autoCapitalize` controls capitalization.

```tsx
<Input
  label="Search"
  type="search"
  enterKeyHint="search"
  autoCapitalize="none"
  onSubmit={(value) => console.log(value)}
/>
```

### Requirements

`securityGauge` shows a password-strength bar and evaluates each `securityRules` pattern against the current value. The separate `InputSecurity`, `InputProgressBar`, `InputRules` and `InputRule` components remain available for custom compositions.

```tsx
<Field>
  <Input
    label="Password"
    type="password"
    autoComplete="new-password"
    securityGauge
    securityRules={[
      { label: "At least 6 characters", patternValidator: /^.{6,}$/ },
      { label: "One number", patternValidator: /\d/ },
      { label: "One uppercase letter", patternValidator: /[A-Z]/ },
    ]}
  />
</Field>
```

### Reusable sample and help

Compose the shared form text components directly when building a custom control.

```tsx
<>
  <Sample id="email-sample">name@example.com</Sample>
  <Help id="email-help" status="error">
    Use a valid email address.
  </Help>
</>
```

## API Reference

The Web control is a native input. `label` renders a `Label` above it, linked by `id` (generated when absent); inside a `Field`, use a `FieldLabel` and `id` instead. `sample` appears below a visible label (it may also be used without one on Web). String `help` appears below the input and is linked as a description on Web; a custom node is rendered as supplied. Native shows `sample` when `label` is present and uses string `help` as the `accessibilityHint` unless an explicit hint is provided. `addOnStart` and `addOnEnd` render around the input without replacing its accessible name. Without a visible label, set `accessibilityLabel`; Native also takes the text of `label` as the name when there is no `accessibilityLabel`. Link other descriptions and errors with `describedBy` on Web, and write errors in text. Keyboard editing and focus follow the platform input. Password visibility can be controlled by changing `type` with a separately labelled button. Native `number` selects a numeric keyboard rather than validating numeric values. `step` is applied on Web only; `name` and `describedBy` are also Web-only. Submission and formatting belong to the application.

`onKeyUp` and `onKeyPress` receive the key then the original event; on Web `onKeyPress` relies on the deprecated `keypress` event, and on Native `onKeyUp` is only reported by hardware keyboards. `onMouseEnter` and `onMouseLeave` receive the original event; on Native they are the pointer enter and leave events. `onSubmit` receives the text then the event, and on Web it does not stop a form from submitting. The types `date` and `datetime-local` are plain text fields on Native, and `min` and `max` are ignored there. On Native, `formatPattern` moves the caret to the end when it changes the text; on Web the caret keeps the number of letters and digits before it. Memoize `formatPattern` to keep the input stable.

| Prop                                      | Type                                               | Default                           | Support               | Description                                                                              |
| ----------------------------------------- | -------------------------------------------------- | --------------------------------- | --------------------- | ---------------------------------------------------------------------------------------- |
| `label`                                   | `ReactNode`                                        | —                                 | Web · Mobile          | Visible label above the input; names it.                                                 |
| `sample`                                  | `string`                                           | —                                 | Web · Mobile          | Example below the label; Native shows it only when a label is present.                   |
| `help`                                    | `string \| ReactNode`                              | —                                 | Web · Mobile          | Help below the input; string content is linked on Web and used as a Native hint.         |
| `addOnStart`, `addOnEnd`                  | `ReactNode`                                        | —                                 | Web · Mobile          | Content rendered before or after the input; interactive content needs its own name.      |
| `type`                                    | `InputType`                                        | `text`                            | Web · Mobile          | `text`, `email`, `password`, `search`, `number`, `tel`, `url`, `date`, `datetime-local`. |
| `status`                                  | `InputStatus`                                      | —                                 | Web · Mobile          | `success`, `warning`, `error`; error also sets invalid state.                            |
| `value`, `defaultValue`                   | `string`                                           | —                                 | Web · Mobile          | Controlled value or initial uncontrolled value.                                          |
| `onChange`                                | `(value: string, event: InteractionEvent) => void` | —                                 | Web · Mobile          | New formatted value and original event; preferred callback name.                         |
| `placeholder`                             | `string`                                           | —                                 | Web · Mobile          | Hint, not a label.                                                                       |
| `disabled`, `readOnly`, `required`        | `boolean`                                          | —                                 | Web · Mobile          | Control interaction and required state; `required` also adds the asterisk of the label.  |
| `maxLength`                               | `number`                                           | —                                 | Web · Mobile          | Maximum length.                                                                          |
| `min`, `max`                              | `number \| string`                                 | —                                 | Web                   | Bounds of a `number` or `date` input.                                                    |
| `step`                                    | `number \| string`                                 | —                                 | Web                   | Increment for a `number` input.                                                          |
| `autoComplete`                            | `string`                                           | —                                 | Web · Mobile          | Platform autofill hint.                                                                  |
| `autoCapitalize`                          | `InputAutoCapitalize`                              | `none` for `email` and `password` | Web · Mobile          | `none`, `sentences`, `words`, `characters`.                                              |
| `enterKeyHint`                            | `InputEnterKeyHint`                                | —                                 | Web · Mobile          | `enter`, `done`, `go`, `next`, `previous`, `search`, `send`.                             |
| `autoFocus`                               | `boolean`                                          | —                                 | Web · Mobile          | Focuses the input when it is first shown.                                                |
| `formatPattern`                           | `(value: string) => string`                        | —                                 | Web · Mobile          | Formats the text on every change and the shown value.                                    |
| `securityGauge`                           | `boolean`                                          | —                                 | Web · Mobile          | Shows a password-strength bar when `type="password"`.                                    |
| `securityRules`                           | `InputSecurityRule[]`                              | —                                 | Web · Mobile          | Password requirements evaluated with each rule's `patternValidator`.                     |
| `onSubmit`                                | `(value: string, event: InteractionEvent) => void` | —                                 | Web · Mobile          | Text and original event when the user submits.                                           |
| `onFocus`, `onBlur`                       | `(event: InteractionEvent) => void`                | —                                 | Web · Mobile          | Original focus or blur event.                                                            |
| `onKeyUp`, `onKeyPress`                   | `(key: string, event: InteractionEvent) => void`   | —                                 | Web · Mobile          | Key (`event.key`) and original event.                                                    |
| `onMouseEnter`, `onMouseLeave`            | `(event: InteractionEvent) => void`                | —                                 | Web · Mobile          | Original event when the pointer enters or leaves.                                        |
| `accessibilityLabel`, `accessibilityHint` | `string`                                           | —                                 | Web · Mobile / Native | Name and Native hint.                                                                    |
| `name`, `describedBy`                     | `string`                                           | —                                 | Web                   | Form name and description IDs.                                                           |
| `id`, `testId`, `style`, `className`      | `CommonProps`                                      | —                                 | Web · Mobile          | Identifiers, style override and Web class.                                               |
