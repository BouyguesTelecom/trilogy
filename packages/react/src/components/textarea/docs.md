---
slug: textarea
name: Textarea
family: Forms
familyOrder: 6
order: 21
description: Edits multiline text with an optional character counter.
---

## Examples

### Basic

Provide a visible label for a multiline field.

```tsx
<Textarea label="Message" rows={4} placeholder="Enter a message" />
```

### Character limit

The counter appears only when `maxLength` is provided.

```tsx
<Textarea
  label="Message"
  sample="Up to 150 characters"
  maxLength={150}
  help="Do not include sensitive information."
/>
```

### Validation

Use a status and explain the error in text.

```tsx
<Textarea label="Message" status="error" help="Enter a message." required />
```

### Reusable sample and help

Use the shared parts independently when composing a custom multiline field.

```tsx
<>
  <Sample id="message-sample">Keep it under 150 characters.</Sample>
  <Help id="message-help" status="warning">
    This field is almost full.
  </Help>
</>
```

## API Reference

On Web, the native textarea is associated with its label and descriptions. On Native, a text label supplies the accessible name and `sample` and string `help` supply the hint unless `accessibilityHint` is provided. If no visible label is used, provide `accessibilityLabel`. Enter inserts a new line; `rows` defaults to 4. The counter shows the current length and limit only when `maxLength` is set. `onChange` receives the text and original event. `name` and `describedBy` are Web-only. `onKeyUp` is hardware-keyboard-only on Native, and Web `onKeyPress` uses the deprecated keypress event.

| Prop                                                                         | Type                                                                  | Default | Description                         |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------- | ------- | ----------------------------------- |
| `label`, `sample`, `help`                                                    | `ReactNode`, `string`, `ReactNode`                                    | —       | Label, example and help.            |
| `status`                                                                     | `TextareaStatus`                                                      | —       | `success`, `warning`, or `error`.   |
| `value`, `defaultValue`, `onChange`                                          | `string`, `string`, `(value, event) => void`                          | —       | Controlled or uncontrolled text.    |
| `rows`                                                                       | `number`                                                              | `4`     | Initial visible line count.         |
| `maxLength`                                                                  | `number`                                                              | —       | Maximum length and visible counter. |
| `placeholder`, `disabled`, `readOnly`, `required`                            | `string`, `boolean`                                                   | —       | Hint and field states.              |
| `autoComplete`, `autoCapitalize`, `enterKeyHint`, `autoFocus`                | `string`, `TextareaAutoCapitalize`, `TextareaEnterKeyHint`, `boolean` | —       | Autofill and keyboard settings.     |
| `onFocus`, `onBlur`, `onKeyUp`, `onKeyPress`, `onMouseEnter`, `onMouseLeave` | callbacks                                                             | —       | Original interaction events.        |
| `accessibilityLabel`, `accessibilityHint`                                    | `string`                                                              | —       | Accessible name and Native hint.    |
| `name`, `describedBy`                                                        | `string`                                                              | —       | Web form name and description IDs.  |
| `id`, `testId`, `className`, `style`                                         | `CommonProps`                                                         | —       | Identifiers and style overrides.    |
