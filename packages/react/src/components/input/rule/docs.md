---
slug: input-rule
name: InputRule
family: Forms
familyOrder: 6
order: 25
parent: input
description: One requirement of an input, with its met or unmet state.
---

## Examples

### Basic

A rule is unmet by default and shows a cross. Set `valid` once the requirement is met to show a check mark.

```tsx
<InputRules accessibilityLabel="Password requirements">
  <InputRule valid>At least 8 characters</InputRule>
  <InputRule>One number</InputRule>
</InputRules>
```

### Translated states

The state is also written in text for assistive technologies. Translate it with `validLabel` and `invalidLabel`.

```tsx
<InputRules accessibilityLabel="Exigences du mot de passe">
  <InputRule valid validLabel="Rempli">
    Huit caractères minimum
  </InputRule>
  <InputRule invalidLabel="À remplir">Un chiffre minimum</InputRule>
</InputRules>
```

### Custom icons

Set `validIcon` or `invalidIcon` on a rule to replace its icon. It takes precedence over the icons of its `InputRules`.

```tsx
<InputRules accessibilityLabel="Password requirements">
  <InputRule valid validIcon={<span>✔</span>}>
    At least 8 characters
  </InputRule>
  <InputRule invalidIcon={<span>✖</span>}>One number</InputRule>
</InputRules>
```

## API Reference

The icon is hidden from assistive technologies and the state is announced as text after the rule on Web, and as the accessibility value of the list item on Native. The default check mark uses the success color and the cross the secondary color, never the only cue. A custom icon is decorative and keeps its own colors; on Native, give text as a `Text`. The icon of a rule is its own prop, else the one of its `InputRules`, else the default.

| Prop                    | Type                                          | Default   | Support      | Description                             |
| ----------------------- | --------------------------------------------- | --------- | ------------ | --------------------------------------- |
| `valid`                 | `boolean`                                     | `false`   | Web · Mobile | Whether the requirement is met.         |
| `validLabel`            | `string`                                      | `Met`     | Web · Mobile | Text announced when met.                |
| `invalidLabel`          | `string`                                      | `Not met` | Web · Mobile | Text announced when not met.            |
| `validIcon`             | `ReactNode`                                   | ✓         | Web · Mobile | Icon when met.                          |
| `invalidIcon`           | `ReactNode`                                   | ✕         | Web · Mobile | Icon when not met.                      |
| `dataAttribute`         | `Record<string, string \| boolean \| number>` | —         | Web · Mobile | Additional data attributes on the rule. |
| `children`              | `ReactNode`                                   | —         | Web · Mobile | Text of the requirement.                |
| `accessibilityLabel`    | `string`                                      | —         | Native       | Accessible name replacing the text.     |
| `id`, `testId`, `style` | `CommonProps`                                 | —         | Web · Mobile | Identifiers and style override.         |
| `className`             | `string`                                      | —         | Web          | Additional CSS classes.                 |
