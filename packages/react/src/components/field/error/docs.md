---
slug: field-error
name: FieldError
family: Forms
familyOrder: 6
order: 6
parent: field
description: Tells what is wrong with a field.
---

## Examples

### Basic

Show a `FieldError` when the value of a control is not valid.

```tsx
<Field>
  <FieldLabel htmlFor="field-error">Name</FieldLabel>
  <input id="field-error" />
  <FieldError>The name is required.</FieldError>
</Field>
```

## API Reference

It is a [`Text`](/components/text) with `size="sm"`, `color="error"` and `role="alert"`: assistive technologies announce it as soon as it appears. The color alone does not tell that it is an error, so write the problem in the text.

| Prop        | Type                                                  | Default | Support      | Description                                     |
| ----------- | ----------------------------------------------------- | ------- | ------------ | ----------------------------------------------- |
| `children`  | `ReactNode`                                           | —       | Web · Mobile | Text of the error.                              |
| `markup`    | `TextMarkup`                                          | `p`     | Web          | HTML element: `h1`–`h6`, `p`, `span`, or `div`. |
| `id`        | `string`                                              | —       | Web · Mobile | Element identifier.                             |
| `testId`    | `string`                                              | —       | Web · Mobile | Testing identifier.                             |
| `className` | `string`                                              | —       | Web          | Additional CSS classes.                         |
| `style`     | `CSSProperties` / `StyleProp<ViewStyle \| TextStyle>` | —       | Web · Mobile | Inline style override.                          |
