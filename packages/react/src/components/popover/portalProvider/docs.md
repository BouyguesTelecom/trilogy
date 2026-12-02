---
slug: popover-portal-provider
name: PopoverPortalProvider
family: Actions
familyOrder: 1
order: 14
parent: popover
description: Hosts native popovers above application content.
---

## Examples

### Basic

Wrap the Native application root once so popover content can render outside clipped parents.

```tsx
<PopoverPortalProvider>
  <AppNavigation />
</PopoverPortalProvider>
```

On Web this component is a no-op. On Native it must wrap the app root and should also wrap separately presented native modal content that contains a Popover.

## API Reference

| Prop                                 | Type          | Default | Support      | Description                               |
| ------------------------------------ | ------------- | ------- | ------------ | ----------------------------------------- |
| `children`                           | `ReactNode`   | —       | Web · Mobile | Application subtree.                      |
| `id`, `testId`, `className`, `style` | `CommonProps` | —       | Web · Mobile | Root view identifiers and style override. |
