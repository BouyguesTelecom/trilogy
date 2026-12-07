---
slug: modal-close
name: ModalClose
family: Feedback
familyOrder: 3
order: 7
parent: modal
description: Closes a modal.
---

## Examples

### Basic

Display a close control inside the modal.

```tsx
<ModalClose>Close</ModalClose>
```

## API Reference

The default close icon uses the `xxl` font size on Web and Native. Visible text
is used as the accessible name unless an explicit `accessibilityLabel` is
provided. The icon-only action defaults to `Close`.

| Prop                 | Type        | Default | Support      | Description            |
| -------------------- | ----------- | ------- | ------------ | ---------------------- |
| `children`           | `ReactNode` | `×`     | Web · Mobile | Visible close content. |
| `accessibilityLabel` | `string`    | `Close` | Web · Mobile | Accessible close name. |
