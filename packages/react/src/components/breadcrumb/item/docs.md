---
slug: breadcrumb-item
name: BreadcrumbItem
family: Navigation
familyOrder: 5
order: 2
parent: breadcrumb
description: Displays a link or the current page in a breadcrumb.
---

## Examples

### Basic

Provide a destination for a link and mark the current page with `active`.

```tsx
<Breadcrumb>
  <BreadcrumbItem href="/">Home</BreadcrumbItem>
  <BreadcrumbItem active>Current page</BreadcrumbItem>
</Breadcrumb>
```

### Router link

Provide a router component and a destination. On Web the component receives `to`; on Native it receives `href`. The following Web example uses a minimal router-compatible link.

```tsx
<Breadcrumb>
  <BreadcrumbItem
    routerLink={({ to, children, ...props }) => (
      <a href={to} {...props}>
        {children}
      </a>
    )}
    href="/catalog"
  >
    Catalog
  </BreadcrumbItem>
  <BreadcrumbItem active>Accessories</BreadcrumbItem>
</Breadcrumb>
```

## API Reference

The active item is not underlined. On Web it exposes `aria-current="page"`. A supplied destination remains a link even when active. Without a router on Native, `href` is opened using React Native `Linking` and must be a URL supported by the device.

| Prop                                 | Type          | Default | Support      | Description                                                  |
| ------------------------------------ | ------------- | ------- | ------------ | ------------------------------------------------------------ |
| `active`                             | `boolean`     | `false` | Web · Mobile | Marks the current page.                                      |
| `href`                               | `string`      | —       | Web · Mobile | Link destination; omitted renders plain text.                |
| `routerLink`                         | `ElementType` | —       | Web · Mobile | Router component receiving `to` on Web or `href` on Native.  |
| `children`                           | `ReactNode`   | —       | Web · Mobile | Item label.                                                  |
| `id`, `testId`, `className`, `style` | `CommonProps` | —       | Web · Mobile | Identifiers and style overrides; `className` applies on Web. |
