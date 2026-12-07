---
slug: modal
name: Modal
family: Feedback
familyOrder: 3
order: 1
description: Displays focused content in a dialog over the application.
---

## Examples

### Basic

Compose a trigger, header, body, footer and close action.

```tsx
<Modal>
  <ModalTrigger>Open Modal</ModalTrigger>
  <ModalContent>
    <ModalHeader>
      <ModalTitle>Hello</ModalTitle>
      <ModalClose />
    </ModalHeader>
    <ModalBody>Modal content</ModalBody>
  </ModalContent>
</Modal>
```

### Controlled

Use `open` and `onChange` when application state controls visibility.

```tsx
<Modal open={open} onChange={(next) => setOpen(next)}>
  <ModalTrigger>Open</ModalTrigger>
  <ModalContent>
    <ModalHeader>
      <ModalTitle>Confirmation</ModalTitle>
    </ModalHeader>
    <ModalBody>Confirmation content</ModalBody>
    <ModalFooter>
      <ModalClose>Close</ModalClose>
    </ModalFooter>
  </ModalContent>
</Modal>
```

### Prevent backdrop dismissal

Keep the dialog open when the backdrop is pressed. A close action and Escape
remain available. `onClose` reports each close request, including in controlled
mode; changing `open` externally does not call it.

```tsx
<Modal unClosable onClose={(event) => console.log("Close requested", event)}>
  <ModalTrigger>Open</ModalTrigger>
  <ModalContent>
    <ModalHeader>
      <ModalTitle>Confirmation</ModalTitle>
      <ModalClose />
    </ModalHeader>
    <ModalBody>Use the close action to dismiss this dialog.</ModalBody>
  </ModalContent>
</Modal>
```

## API Reference

The Web content is rendered in a portal with a backdrop, locks page scrolling, traps focus and closes with Escape or the backdrop unless `unClosable` is set. It returns focus to the trigger. The Native content uses `RNModal` with a backdrop and Android back closes it. Include a `ModalClose` action inside the dialog, especially when backdrop dismissal is disabled.

`onClose` receives `undefined` for the Native hardware back action.

| Prop          | Type                                                | Default | Support      | Description                                |
| ------------- | --------------------------------------------------- | ------- | ------------ | ------------------------------------------ |
| `open`        | `boolean`                                           | —       | Web · Mobile | Controlled visibility.                     |
| `defaultOpen` | `boolean`                                           | `false` | Web · Mobile | Initial uncontrolled visibility.           |
| `onChange`    | `(open: boolean, event?: InteractionEvent) => void` | —       | Web · Mobile | Reports visibility and the platform event. |
| `onClose`     | `(event?: InteractionEvent) => void`                | —       | Web · Mobile | Reports a close request and its event.     |
| `unClosable`  | `boolean`                                           | `false` | Web · Mobile | Disables backdrop dismissal.               |
| `children`    | `ReactNode`                                         | —       | Web · Mobile | Modal parts.                               |
