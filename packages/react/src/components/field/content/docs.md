---
slug: field-content
name: FieldContent
family: Forms
familyOrder: 6
order: 3
parent: field
description: Groups the label, the description and the error of a field, next to its control.
---

## Examples

### Basic

Put the `FieldLabel` and the `FieldDescription` in a `FieldContent`, before the control of a horizontal `Field`.

```tsx
<Field orientation="horizontal" justifyContent="space-between">
  <FieldContent>
    <FieldLabel htmlFor="switch-content">Share across devices</FieldLabel>
    <FieldDescription>Focus is shared across devices.</FieldDescription>
  </FieldContent>
  <Switch id="switch-content" />
</Field>
```

## API Reference

It stacks its children in a column with a small gap. In a horizontal `Field` it sits next to the control, and shrinks to wrap its text; `justifyContent` and `alignItems` on the `Field` place the control.
