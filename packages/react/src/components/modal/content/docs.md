---
slug: modal-content
name: ModalContent
family: Feedback
familyOrder: 3
order: 3
parent: modal
description: Contains the modal content and presentation layer.
---

## Examples

### Basic

Render the modal presentation and its accessible dialog semantics.

```tsx
<ModalContent>
  <ModalTitle>Hello</ModalTitle>
</ModalContent>
```

## API Reference

On Web, the backdrop fades in and the dialog rises into place when opened;
on close, the backdrop fades out and the dialog moves down. Both animations
are disabled when reduced motion is requested. Native behavior is unchanged.

| Prop       | Type        | Default | Support      | Description    |
| ---------- | ----------- | ------- | ------------ | -------------- |
| `children` | `ReactNode` | —       | Web · Mobile | Modal content. |
