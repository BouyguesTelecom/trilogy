---
slug: field
name: Field
family: Forms
familyOrder: 6
order: 2
description: Arranges a control with its label, description and error, vertically or horizontally.
---

## Examples

### Basic

A `Field` stacks a `FieldLabel`, a control, and a `FieldDescription`. `FieldLabel` links to the control with `htmlFor`, which takes the `id` of the control.

```tsx
<Field>
  <FieldLabel htmlFor="field-email">Email</FieldLabel>
  <input id="field-email" type="email" />
  <FieldDescription>We only write to you about your order.</FieldDescription>
</Field>
```

### With a switch

`orientation="horizontal"` puts the parts in a row, with the switch next to the content and the gap between them. Give the `Switch` the `id` that the `FieldLabel` points to.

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

### Alignment

Nothing is aligned or distributed by default: the control sits next to the content. `justifyContent` and `alignItems` place the parts. Here the switch goes to the other end, level with the label.

```tsx
<Field
  orientation="horizontal"
  justifyContent="space-between"
  alignItems="flex-start"
>
  <FieldContent>
    <FieldLabel htmlFor="switch-alignment">Share across devices</FieldLabel>
    <FieldDescription>
      Focus is shared across devices, and turns off when you leave the app.
    </FieldDescription>
  </FieldContent>
  <Switch id="switch-alignment" />
</Field>
```

### With an error

A `FieldError` tells what is wrong. It is announced as soon as it appears.

```tsx
<Field>
  <FieldLabel htmlFor="field-name">Name</FieldLabel>
  <input id="field-name" />
  <FieldError>The name is required.</FieldError>
</Field>
```

### In a set

A `FieldSet` gathers fields under a `FieldLegend`, and a `FieldGroup` stacks fields or sets.

```tsx
<FieldGroup>
  <FieldSet>
    <FieldLegend>Notifications</FieldLegend>
    <Field orientation="horizontal" justifyContent="space-between">
      <FieldContent>
        <FieldLabel htmlFor="switch-email">Email</FieldLabel>
        <FieldDescription>Receive a summary each morning.</FieldDescription>
      </FieldContent>
      <Switch id="switch-email" defaultChecked />
    </Field>
    <Field orientation="horizontal" justifyContent="space-between">
      <FieldContent>
        <FieldLabel htmlFor="switch-push">Push</FieldLabel>
        <FieldDescription>Receive an alert for each reply.</FieldDescription>
      </FieldContent>
      <Switch id="switch-push" />
    </Field>
  </FieldSet>
</FieldGroup>
```

## API Reference

| Prop             | Type                  | Default    | Support      | Description                                                                                                    |
| ---------------- | --------------------- | ---------- | ------------ | -------------------------------------------------------------------------------------------------------------- |
| `orientation`    | `FieldOrientation`    | `vertical` | Web · Mobile | Layout axis: `vertical` stacks the parts, `horizontal` puts them in a row.                                     |
| `alignItems`     | `FieldAlignItems`     | —          | Web · Mobile | Aligns the parts on the cross axis: `center`, `flex-start`, `flex-end` or `stretch`.                           |
| `justifyContent` | `FieldJustifyContent` | —          | Web · Mobile | Distributes the parts on the main axis: `center`, `flex-start`, `flex-end`, `space-between` or `space-around`. |
| `children`       | `ReactNode`           | —          | Web · Mobile | A `FieldContent` and the control, or a label, the control, a description and an error.                         |

A `Field` has no state of its own: the parts are independent and linked by the `id` of the control, so it works with a `Switch` or any form element.
