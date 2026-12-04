---
slug: input-group
name: InputGroup
family: Forms
familyOrder: 6
order: 21
parent: input
description: Groups an input with prefix and suffix content.
---

## Examples

### Basic

Write one `Input` and optional add-ons in their visual order.

```tsx
<InputGroup>
  <InputGroupAddOn>€</InputGroupAddOn>
  <Input accessibilityLabel="Amount" />
  <InputGroupAddOn>EUR</InputGroupAddOn>
</InputGroup>
```

## API Reference

The group has no additional role; the input and interactive add-ons retain their own names and keyboard behavior. Native text must be wrapped in `Text`. Use one input per group.

| Prop                                 | Type          | Default | Support      | Description                                |
| ------------------------------------ | ------------- | ------- | ------------ | ------------------------------------------ |
| `children`                           | `ReactNode`   | —       | Web · Mobile | One input and optional add-ons.            |
| `id`, `testId`, `style`, `className` | `CommonProps` | —       | Web · Mobile | Identifiers, style override and Web class. |
