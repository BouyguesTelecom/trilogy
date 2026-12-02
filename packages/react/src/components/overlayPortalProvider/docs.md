---
slug: overlay-portal-provider
name: OverlayPortalProvider
family: Actions
familyOrder: 1
order: 14
description: Hosts native Dropdown and Popover overlays above application content.
---

## Examples

### Basic

Wrap the Native application root once so Dropdown menus and Popover content can render outside clipped parents. A single provider serves every overlay component.

```tsx
<OverlayPortalProvider>
  <Text>Application content</Text>
</OverlayPortalProvider>
```

Native only: on Web the component renders its children unchanged, because Dropdown, Popover and Tooltip content already renders in a portal on `document.body`. It must wrap the app root and should also wrap separately presented native modal content that contains a Dropdown or Popover.

## API Reference

| Prop                                 | Type          | Default | Support      | Description                               |
| ------------------------------------ | ------------- | ------- | ------------ | ----------------------------------------- |
| `children`                           | `ReactNode`   | —       | Web · Mobile | Application subtree.                      |
| `id`, `testId`, `className`, `style` | `CommonProps` | —       | Web · Mobile | Root view identifiers and style override. |
