---
slug: drawer-footer
name: DrawerFooter
family: Feedback
familyOrder: 3
order: 11
parent: drawer
description: Footer region for drawer actions.
---

## Examples

### Basic

Use the footer for drawer actions. When placed last inside `DrawerContent`, it stays at the bottom while `DrawerBody` scrolls as needed.

```tsx
<DrawerFooter>
  <DrawerClose>Close</DrawerClose>
</DrawerFooter>
```

## API Reference

| Prop       | Type        | Default | Support      | Description     |
| ---------- | ----------- | ------- | ------------ | --------------- |
| `children` | `ReactNode` | —       | Web · Mobile | Footer content. |
