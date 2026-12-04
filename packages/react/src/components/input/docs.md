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

Use a group for content before or after the input. On Native, wrap text add-ons in `Text`.

```tsx
<InputGroup>
  <InputGroupAddOn>€</InputGroupAddOn>
  <Input accessibilityLabel="Amount" type="number" />
  <InputGroupAddOn>EUR</InputGroupAddOn>
</InputGroup>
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

`formatPattern` formats the text on every change, and the `value` and `defaultValue` that are shown. `onValueChange` receives the formatted text.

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

Keep validation in the application. `InputRules` lists the requirements and each `InputRule` tells whether it is met with `valid`. Wrap them with an `InputProgressBar` in an `InputSecurity`: the bar counts the met rules by itself.

```tsx
<Field>
  <Input
    label="Password"
    type="password"
    autoComplete="new-password"
    defaultValue="trilogy"
  />
  <InputSecurity>
    <InputProgressBar accessibilityLabel="Password requirements met" />
    <InputRules accessibilityLabel="Password requirements">
      <InputRule valid>At least 6 characters</InputRule>
      <InputRule>One number</InputRule>
      <InputRule>One uppercase letter</InputRule>
    </InputRules>
  </InputSecurity>
</Field>
```

## API Reference

The Web control is a native input. `label` renders a `Label` above it, linked by `id` (generated when absent); inside a `Field` or an `InputGroup`, use a `FieldLabel` and `id` rather than `label`. Without a visible label, set `accessibilityLabel`; Native also takes the text of `label` as the name when there is no `accessibilityLabel`, and can use `accessibilityHint`. Link descriptions and errors with `describedBy` on Web, and write errors in text. Keyboard editing and focus follow the platform input. Password visibility can be controlled by changing `type` with a separately labelled button. Native `number` selects a numeric keyboard rather than validating numeric values. `name` and `describedBy` are Web-only; submission and formatting belong to the application.

`onKeyUp` and `onKeyPress` receive the key then the original event; on Web `onKeyPress` relies on the deprecated `keypress` event, and on Native `onKeyUp` is only reported by hardware keyboards. `onMouseEnter` and `onMouseLeave` receive the original event; on Native they are the pointer enter and leave events. `onSubmit` receives the text then the event, and on Web it does not stop a form from submitting. The types `date` and `datetime-local` are plain text fields on Native, and `min` and `max` are ignored there. On Native, `formatPattern` moves the caret to the end when it changes the text; on Web the caret keeps the number of letters and digits before it. Memoize `formatPattern` to keep the input stable.

| Prop                                      | Type                                               | Default                           | Support               | Description                                                                              |
| ----------------------------------------- | -------------------------------------------------- | --------------------------------- | --------------------- | ---------------------------------------------------------------------------------------- |
| `label`                                   | `ReactNode`                                        | —                                 | Web · Mobile          | Visible label above the input; names it.                                                 |
| `type`                                    | `InputType`                                        | `text`                            | Web · Mobile          | `text`, `email`, `password`, `search`, `number`, `tel`, `url`, `date`, `datetime-local`. |
| `status`                                  | `InputStatus`                                      | —                                 | Web · Mobile          | `success`, `warning`, `error`; error also sets invalid state.                            |
| `value`, `defaultValue`                   | `string`                                           | —                                 | Web · Mobile          | Controlled value or initial uncontrolled value.                                          |
| `onValueChange`                           | `(value: string, event: InteractionEvent) => void` | —                                 | Web · Mobile          | New value and original event.                                                            |
| `placeholder`                             | `string`                                           | —                                 | Web · Mobile          | Hint, not a label.                                                                       |
| `disabled`, `readOnly`, `required`        | `boolean`                                          | —                                 | Web · Mobile          | Control interaction and required state; `required` also adds the asterisk of the label.  |
| `maxLength`                               | `number`                                           | —                                 | Web · Mobile          | Maximum length.                                                                          |
| `min`, `max`                              | `number \| string`                                 | —                                 | Web                   | Bounds of a `number` or `date` input.                                                    |
| `autoComplete`                            | `string`                                           | —                                 | Web · Mobile          | Platform autofill hint.                                                                  |
| `autoCapitalize`                          | `InputAutoCapitalize`                              | `none` for `email` and `password` | Web · Mobile          | `none`, `sentences`, `words`, `characters`.                                              |
| `enterKeyHint`                            | `InputEnterKeyHint`                                | —                                 | Web · Mobile          | `enter`, `done`, `go`, `next`, `previous`, `search`, `send`.                             |
| `autoFocus`                               | `boolean`                                          | —                                 | Web · Mobile          | Focuses the input when it is first shown.                                                |
| `formatPattern`                           | `(value: string) => string`                        | —                                 | Web · Mobile          | Formats the text on every change and the shown value.                                    |
| `onSubmit`                                | `(value: string, event: InteractionEvent) => void` | —                                 | Web · Mobile          | Text and original event when the user submits.                                           |
| `onFocus`, `onBlur`                       | `(event: InteractionEvent) => void`                | —                                 | Web · Mobile          | Original focus or blur event.                                                            |
| `onKeyUp`, `onKeyPress`                   | `(key: string, event: InteractionEvent) => void`   | —                                 | Web · Mobile          | Key (`event.key`) and original event.                                                    |
| `onMouseEnter`, `onMouseLeave`            | `(event: InteractionEvent) => void`                | —                                 | Web · Mobile          | Original event when the pointer enters or leaves.                                        |
| `accessibilityLabel`, `accessibilityHint` | `string`                                           | —                                 | Web · Mobile / Native | Name and Native hint.                                                                    |
| `name`, `describedBy`                     | `string`                                           | —                                 | Web                   | Form name and description IDs.                                                           |
| `id`, `testId`, `style`, `className`      | `CommonProps`                                      | —                                 | Web · Mobile          | Identifiers, style override and Web class.                                               |
