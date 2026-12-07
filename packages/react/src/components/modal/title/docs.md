---
slug: modal-title
name: ModalTitle
family: Feedback
familyOrder: 3
order: 6
parent: modal
description: Accessible title for a modal.
---

## Examples

### Basic

Provide the accessible modal title.

```tsx
<ModalTitle>Hello</ModalTitle>
```

### Markup

Select the HTML element according to the surrounding heading hierarchy.

```tsx
<ModalTitle markup="h2">Confirmation</ModalTitle>
```

## API Reference

`ModalTitle` uses `Title` typography at size `xxl` on Web and Native.
Web defaults to an `h1`; choose an
appropriate heading level for the document. As with `Title`, Native always
exposes the `header` role and does not change semantics with `markup`.
The modal does not currently link this title as its accessible name automatically.

| Prop       | Type               | Default | Support      | Description                                |
| ---------- | ------------------ | ------- | ------------ | ------------------------------------------ |
| `children` | `ReactNode`        | —       | Web · Mobile | Title text.                                |
| `markup`   | `ModalTitleMarkup` | `h1`    | Web          | Element: `h1`–`h6`, `p`, `span`, or `div`. |
