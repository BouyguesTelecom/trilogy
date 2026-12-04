---
slug: switch
name: Switch
family: Forms
familyOrder: 6
order: 1
description: Turns a setting on or off, with an optional label before or after the control.
---

## Examples

### Basic

`label` is the text of the switch. It is a bold `Label` linked to the control, so it names the switch and turns it on or off when it is clicked.

```tsx
<Switch label="Enable notifications" />
```

### Label placement

`labelPlacement` puts the label on the `left` of the control, or on the `right`, which is the default.

```tsx
<Switch label="Enable notifications" labelPlacement="left" />
```

### Full width

`fullWidth` makes the switch take the full width of its container, so the label and the control sit at the two ends, with the gap as a minimum. It works with the label on either side.

```tsx
<Switch fullWidth label="Enable notifications" labelPlacement="left" />
```

### Without a label

The label is optional. Name the switch with `accessibilityLabel` then.

```tsx
<Switch accessibilityLabel="Enable notifications" />
```

### In a field

Inside a horizontal `Field`, a `FieldLabel` and a `FieldDescription` name and explain the switch, which sits next to them. `justifyContent="space-between"` on the `Field` would put it at the other end. Give the `Switch` the `id` that the `FieldLabel` points to with `htmlFor`.

```tsx
<Field orientation="horizontal">
  <FieldContent>
    <FieldLabel htmlFor="switch-focus-mode">Share across devices</FieldLabel>
    <FieldDescription>
      Focus is shared across devices, and turns off when you leave the app.
    </FieldDescription>
  </FieldContent>
  <Switch id="switch-focus-mode" />
</Field>
```

### Initial state

`defaultChecked` turns an uncontrolled switch on initially.

```tsx
<Switch defaultChecked label="Enable notifications" />
```

### Controlled

`checked` and `onChange` give the value to the parent: the handler receives the next value, then the event.

```tsx
<Switch
  checked
  onChange={(checked, event) => console.log(checked)}
  label="Enable notifications"
/>
```

### Disabled

A disabled switch ignores the user and is greyed, with its label.

```tsx
<Switch disabled defaultChecked label="Enable notifications" />
```

## API Reference

| Prop                        | Type                                                        | Default  | Support        | Description                                                        |
| --------------------------- | ----------------------------------------------------------- | -------- | --------------- | ------------------------------------------------------------------ |
| `label`                     | `ReactNode`                                                | —        | Web · Mobile    | Optional label of the switch.                                    |
| `labelPlacement`            | `SwitchLabelPlacement`                                    | `right`  | Web · Mobile    | Side of the label: `left` or `right`.                          |
| `fullWidth`                 | `boolean`                                                  | `false`  | Web · Mobile    | Expands the switch to its container width.                      |
| `checked`                   | `boolean`                                                  | —        | Web · Mobile    | Controlled checked state.                                        |
| `defaultChecked`            | `boolean`                                                  | `false`  | Web · Mobile    | Initial uncontrolled checked state.                              |
| `onChange`                  | `(checked: boolean, event: InteractionEvent) => void`    | —        | Web · Mobile    | Reports the next checked value and event.                        |
| `disabled`                  | `boolean`                                                  | `false`  | Web · Mobile    | Prevents toggling.                                              |
| `id`, `testId`, `style`, `className` | `CommonProps`                                      | —        | Web · Mobile    | Identifiers and style override.                                  |
| `accessibilityLabel`        | `string`                                                  | —        | Web · Mobile    | Accessible name, replacing the label's name.                    |

On Web, the control is a native checkbox with the `switch` role, so the Space key and the form behavior come with it, and the label is a `label` linked to it. On Native, the whole `Switch` is the pressable element, with the `switch` role and its checked and disabled states, and the thumb slides unless reduced motion is on.
