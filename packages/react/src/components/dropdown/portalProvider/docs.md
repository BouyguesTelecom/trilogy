---
slug: dropdown-portal-provider
name: DropdownPortalProvider
family: Actions
familyOrder: 1
order: 14
description: Deprecated alias of OverlayPortalProvider.
---

## Examples

### Basic

Wrap the Native application root once so dropdown menus can render outside clipped parents. This component is a deprecated alias of `OverlayPortalProvider`; prefer `OverlayPortalProvider`, which also hosts Popover content.

```tsx
<DropdownPortalProvider>
  <AppNavigation />
</DropdownPortalProvider>
```

Native only: there is no portal on Web, where this component renders its children unchanged.

## API Reference

| Prop                                 | Type          | Default | Support      | Description                               |
| ------------------------------------ | ------------- | ------- | ------------ | ----------------------------------------- |
| `children`                           | `ReactNode`   | —       | Web · Mobile | Application subtree.                      |
| `id`, `testId`, `className`, `style` | `CommonProps` | —       | Web · Mobile | Root view identifiers and style override. |
