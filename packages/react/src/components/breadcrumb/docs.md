---
slug: breadcrumb
name: Breadcrumb
family: Navigation
familyOrder: 5
order: 1
description: Displays the path to the current page.
---

## Examples

### Basic

Compose the path with items and mark the current page active. A chevron separator is rendered between items.

```tsx
<Breadcrumb>
  <BreadcrumbItem href="/">Home</BreadcrumbItem>
  <BreadcrumbItem href="/catalog">Catalog</BreadcrumbItem>
  <BreadcrumbItem active>Accessories</BreadcrumbItem>
</Breadcrumb>
```

### Action without destination

An item with `onClick` and no `href` is a button.

```tsx
<Breadcrumb accessibilityLabel="Category navigation">
  <BreadcrumbItem onClick={() => {}}>Categories</BreadcrumbItem>
  <BreadcrumbItem active>Current page</BreadcrumbItem>
</Breadcrumb>
```

## API Reference

On Web, the navigation landmark is named by `accessibilityLabel`; the default is `Breadcrumb`. On Native, the navigation container receives the same name without grouping its interactive children. Separators are hidden from assistive technologies.

| Prop                                 | Type          | Default      | Support      | Description                                                  |
| ------------------------------------ | ------------- | ------------ | ------------ | ------------------------------------------------------------ |
| `children`                           | `ReactNode`   | —            | Web · Mobile | Ordered breadcrumb items.                                    |
| `accessibilityLabel`                 | `string`      | `Breadcrumb` | Web · Mobile | Localizable name of the navigation container.                |
| `id`, `testId`, `className`, `style` | `CommonProps` | —            | Web · Mobile | Identifiers and style overrides; `className` applies on Web. |
