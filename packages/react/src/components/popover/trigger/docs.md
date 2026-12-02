---
slug: popover-trigger
name: PopoverTrigger
family: Actions
familyOrder: 1
order: 12
parent: popover
description: Toggles a popover.
---

## Examples

### Basic

Place the label as text inside the trigger.

```tsx
<Popover>
  <PopoverTrigger>Open Popover</PopoverTrigger>
  <PopoverContent>Popover content</PopoverContent>
</Popover>
```

### Element

Pass an element to use your own trigger, such as a `Button`.

```tsx
<Popover>
  <PopoverTrigger>
    <button type="button">Details</button>
  </PopoverTrigger>
  <PopoverContent>Popover content</PopoverContent>
</Popover>
```

## API Reference

On Web, an element child is wrapped in a `display: contents` span instead of being cloned, so it also works when passed from a Next.js Server Component.

| Prop       | Type        | Default | Support      | Description                                                     |
| ---------- | ----------- | ------- | ------------ | --------------------------------------------------------------- |
| `children` | `ReactNode` | —       | Web · Mobile | Text rendered in a button, or a single element used as trigger. |
