---
slug: input-rules
name: InputRules
family: Forms
familyOrder: 6
order: 24
parent: input
description: Lists the requirements of an input.
---

## Examples

### Basic

Put one `InputRule` per requirement; the list is named by `accessibilityLabel`.

```tsx
<InputRules accessibilityLabel="Password requirements">
  <InputRule valid>At least 8 characters</InputRule>
  <InputRule>One number</InputRule>
</InputRules>
```

### Custom icons

`validIcon` and `invalidIcon` replace the check mark and the cross of every rule. An `InputRule` can still set its own.

```tsx
<InputRules
  accessibilityLabel="Password requirements"
  validIcon={<span>✔</span>}
  invalidIcon={<span>✖</span>}
>
  <InputRule valid>At least 8 characters</InputRule>
  <InputRule>One number</InputRule>
</InputRules>
```

## API Reference

`InputRules` is a list: a `ul` on Web and a `list` role on Native. Its children are `InputRule` elements, laid out in two columns and wrapping to the next row after every two rules. The icons line up at the start of the first column and at the end of the second, where the text is aligned to the end of the list with its icon right after it; a long text wraps inside its column. Place it in an `InputSecurity` with an `InputProgressBar` to show how many rules are met.

| Prop                    | Type          | Default | Support      | Description                     |
| ----------------------- | ------------- | ------- | ------------ | ------------------------------- |
| `children`              | `ReactNode`   | —       | Web · Mobile | `InputRule` children.           |
| `validIcon`             | `ReactNode`   | ✓       | Web · Mobile | Icon of every `valid` rule.     |
| `invalidIcon`           | `ReactNode`   | ✕       | Web · Mobile | Icon of every other rule.       |
| `accessibilityLabel`    | `string`      | —       | Web · Mobile | Accessible name of the list.    |
| `id`, `testId`, `style` | `CommonProps` | —       | Web · Mobile | Identifiers and style override. |
| `className`             | `string`      | —       | Web          | Additional CSS classes.         |
