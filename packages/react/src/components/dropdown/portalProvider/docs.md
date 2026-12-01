---
slug: dropdown-portal-provider
name: DropdownPortalProvider
family: Actions
familyOrder: 1
order: 14
description: Hosts native dropdown menus above application content.
---

## Examples

### Basic

Wrap the Native application root once so dropdown menus can render outside clipped parents.

```tsx
<DropdownPortalProvider>
  <AppNavigation />
</DropdownPortalProvider>
```

On Web this component is a no-op. On Native it must wrap the app root and should also wrap separately presented native modal content that contains a Dropdown.

## API Reference

| Prop                                 | Type          | Default | Support      | Description                               |
| ------------------------------------ | ------------- | ------- | ------------ | ----------------------------------------- |
| `children`                           | `ReactNode`   | —       | Web · Mobile | Application subtree.                      |
| `id`, `testId`, `className`, `style` | `CommonProps` | —       | Web · Mobile | Root view identifiers and style override. |
