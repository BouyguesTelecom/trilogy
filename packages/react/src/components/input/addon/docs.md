---
slug: input-group-add-on
name: InputGroupAddOn
family: Forms
familyOrder: 6
order: 22
parent: input
description: Places content before or after an input.
---

## Examples

### Basic

Place the add-on before or after the input; give interactive children their own accessible name.

```tsx
<InputGroup>
  <InputGroupAddOn>https://</InputGroupAddOn>
  <Input accessibilityLabel="Website" />
</InputGroup>
```

## API Reference

Add-ons do not create an interactive role or hide their children from assistive technology. Wrap Native text in `Text` and label any button or icon.

| Prop                                 | Type          | Default | Support      | Description                                |
| ------------------------------------ | ------------- | ------- | ------------ | ------------------------------------------ |
| `children`                           | `ReactNode`   | —       | Web · Mobile | Prefix or suffix content.                  |
| `id`, `testId`, `style`, `className` | `CommonProps` | —       | Web · Mobile | Identifiers, style override and Web class. |
