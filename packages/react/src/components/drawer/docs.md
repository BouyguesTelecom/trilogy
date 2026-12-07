---
slug: drawer
name: Drawer
family: Feedback
familyOrder: 3
order: 2
description: Displays an edge panel that can be dragged and snapped.
---

## Examples

### Basic

Use a bottom drawer with standard close behavior.

```tsx
<Drawer side="bottom">
  <DrawerTrigger>Open Drawer</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Hello</DrawerTitle>
      <DrawerClose />
    </DrawerHeader>
    <DrawerBody>Drawer content</DrawerBody>
    <DrawerFooter>
      <DrawerClose>Close</DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>
```

### Snap points

Use normalized height or width ratios for sheets that snap at 25%, 50% and 100%.

```tsx
<Drawer side="bottom" draggable snapPoints={[0.25, 0.5, 1]}>
  <DrawerTrigger>Open Drawer</DrawerTrigger>
  <DrawerContent>Drawer content</DrawerContent>
</Drawer>
```

## API Reference

`side` controls which viewport edge is used. `snapPoints` are ratios greater than 0 and at most 1. Each opening starts at the first valid value in the supplied array, regardless of sorting. Invalid values are ignored. `draggable` enables gesture dismissal and snap behavior where gestures are available.

On Native, wrap the application in `SafeAreaProvider` from `react-native-safe-area-context` so the drawer follows system insets, including after rotation. `DrawerBody` scrolls when the selected snap point cannot show all its content; very small snap points may leave little room between the header and footer.

Scroll inside `DrawerBody` to read long content. Drag the drawer header to change snap points or dismiss a draggable drawer without interrupting the body scroll. On Native, a horizontal swipe inside the body also moves a left or right drawer. For a draggable bottom drawer with snap points, swiping the body moves the drawer first; the body scrolls after the largest point is reached. Once the body is back at the top, a downward swipe moves the drawer again.

`unClosable` prevents backdrop dismissal only. `onClose` reports close requests, including in controlled mode; the event is undefined for Native hardware back and gesture completion.

| Prop          | Type                                                | Default  | Support      | Description                                |
| ------------- | --------------------------------------------------- | -------- | ------------ | ------------------------------------------ |
| `open`        | `boolean`                                           | —        | Web · Mobile | Controlled visibility.                     |
| `defaultOpen` | `boolean`                                           | `false`  | Web · Mobile | Initial uncontrolled visibility.           |
| `onChange`    | `(open: boolean, event?: InteractionEvent) => void` | —        | Web · Mobile | Reports visibility and the platform event. |
| `onClose`     | `(event?: InteractionEvent) => void`                | —        | Web · Mobile | Reports a close request.                   |
| `unClosable`  | `boolean`                                           | `false`  | Web · Mobile | Prevents backdrop dismissal.               |
| `side`        | `DrawerSide`                                        | `bottom` | Web · Mobile | Edge: `top`, `right`, `bottom`, `left`.    |
| `draggable`   | `boolean`                                           | `false`  | Web · Mobile | Enables drag interaction.                  |
| `snapPoints`  | `number[]`                                          | `[]`     | Web · Mobile | Normalized snap ratios.                    |
