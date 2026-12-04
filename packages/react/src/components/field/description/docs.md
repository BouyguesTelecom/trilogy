---
slug: field-description
name: FieldDescription
family: Forms
familyOrder: 6
order: 5
parent: field
description: Explains a field in a smaller secondary text.
---

## Examples

### Basic

Put a `FieldDescription` under the label of a field to say what the control does.

```tsx
<Field>
  <FieldLabel htmlFor="field-description">Password</FieldLabel>
  <input id="field-description" type="password" />
  <FieldDescription>Use at least 12 characters.</FieldDescription>
</Field>
```

## API Reference

It is a [`Text`](/components/text) with `size="sm"` and `color="secondary"`. Its props are the ones of `Text` that make sense here.

| Prop        | Type                                                  | Default | Support      | Description                                     |
| ----------- | ----------------------------------------------------- | ------- | ------------ | ----------------------------------------------- |
| `children`  | `ReactNode`                                           | —       | Web · Mobile | Text of the description.                        |
| `markup`    | `TextMarkup`                                          | `p`     | Web          | HTML element: `h1`–`h6`, `p`, `span`, or `div`. |
| `id`        | `string`                                              | —       | Web · Mobile | Element identifier.                             |
| `testId`    | `string`                                              | —       | Web · Mobile | Testing identifier.                             |
| `className` | `string`                                              | —       | Web          | Additional CSS classes.                         |
| `style`     | `CSSProperties` / `StyleProp<ViewStyle \| TextStyle>` | —       | Web · Mobile | Inline style override.                          |
