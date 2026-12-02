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
  <AppNavigation />
</OverlayPortalProvider>
```

Native only: there is no portal on Web, where the component renders its children unchanged. It must wrap the app root and should also wrap separately presented native modal content that contains a Dropdown or Popover. `DropdownPortalProvider` is kept as an alias of this component.

## API Reference

| Prop                                 | Type          | Default | Support      | Description                               |
| ------------------------------------ | ------------- | ------- | ------------ | ----------------------------------------- |
| `children`                           | `ReactNode`   | —       | Web · Mobile | Application subtree.                      |
| `id`, `testId`, `className`, `style` | `CommonProps` | —       | Web · Mobile | Root view identifiers and style override. |
