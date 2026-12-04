---
slug: input-security
name: InputSecurity
family: Forms
familyOrder: 6
order: 26
parent: input
description: Wraps the progress bar and the rules of an input, and fills the bar from the rules.
---

## Examples

### Basic

Put an `InputProgressBar` and an `InputRules` directly inside. The bar needs no `value` or `max`: it counts the `valid` rules, and its color goes from error to warning to success.

```tsx
<InputSecurity>
  <InputProgressBar accessibilityLabel="Password requirements met" />
  <InputRules accessibilityLabel="Password requirements">
    <InputRule valid>Between 8 and 20 characters</InputRule>
    <InputRule valid>Special characters</InputRule>
    <InputRule>Uppercase</InputRule>
    <InputRule>Lowercase</InputRule>
    <InputRule>Number</InputRule>
  </InputRules>
</InputSecurity>
```

### With an input

Compute each `valid` from the value of the input; the bar follows.

```tsx
<Field>
  <Input
    label="Password"
    type="password"
    autoComplete="new-password"
    defaultValue="Trilogy1"
  />
  <InputSecurity>
    <InputProgressBar accessibilityLabel="Password requirements met" />
    <InputRules accessibilityLabel="Password requirements">
      <InputRule valid>At least 8 characters</InputRule>
      <InputRule valid>One number</InputRule>
      <InputRule>One special character</InputRule>
    </InputRules>
  </InputSecurity>
</Field>
```

## API Reference

`InputSecurity` has no role of its own: the progress bar and the list keep their names. It counts the `InputRule` elements written directly inside the `InputRules` that are direct children, so a rule wrapped in another component is not counted. An `InputProgressBar` inside it takes its `value` and `max` from these rules unless it is given its own.

| Prop                                 | Type          | Default | Support      | Description                                |
| ------------------------------------ | ------------- | ------- | ------------ | ------------------------------------------ |
| `children`                           | `ReactNode`   | —       | Web · Mobile | An `InputProgressBar` and an `InputRules`. |
| `id`, `testId`, `style`, `className` | `CommonProps` | —       | Web · Mobile | Identifiers, style override and Web class. |
