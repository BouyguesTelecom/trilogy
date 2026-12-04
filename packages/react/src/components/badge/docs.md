---
slug: badge
name: Badge
family: Feedback
familyOrder: 2
order: 6
description: Displays a short count, word or icon, optionally on another element.
---

## Examples

### Basic

Provide content through `label`.

```tsx
<Badge label={5} />
```

### Size and background

Use semantic backgrounds and fixed badge sizes.

```tsx
<div className="preview-stack">
  <Badge label="New" background="error" />
  <Badge label="99+" size="small" background="accent" />
</div>
```

### On another element

Pass the wrapped element as children and choose a corner with `placement`.

```tsx
<Badge label={5} background="error" placement="top-right">
  <Button variant="secondary">Inbox</Button>
</Badge>
```

### Interactive badge

Provide `onClick` to activate the badge independently of a wrapped element.

```tsx
<Badge label="Open" onClick={(event) => console.log(event)} />
```

## API Reference

Without `onClick`, the badge is static. With `onClick`, it is a button: Enter and Space activate it on Web, and Native exposes the button role. On Web, the forwarded ref points to the badge's `span` or `button`. Provide `accessibilityLabel` for an icon-only button and avoid interactive children in `label`. The text color uses light theme colors on Web and the active theme on Native.

| Prop                    | Type                          | Default     | Support      | Description                                                                                                            |
| ----------------------- | ----------------------------- | ----------- | ------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `label`                 | `ReactNode`                   | —           | Web · Native | Content inside the badge; absent renders an empty badge.                                                               |
| `children`              | `ReactNode`                   | —           | Web · Native | Element wrapped by the badge.                                                                                          |
| `placement`             | `BadgePlacement`              | `top-right` | Web · Native | Corner of the wrapped element: `top-left`, `top-right`, `bottom-left`, `bottom-right`.                                 |
| `size`                  | `BadgeSize`                   | `default`   | Web · Native | `default` or `small`.                                                                                                  |
| `background`            | `BackgroundColors`            | `secondary` | Web · Native | Semantic background color.                                                                                             |
| `onClick`               | `(event: ClickEvent) => void` | —           | Web · Native | Receives the original click or press event from the badge.                                                             |
| `accessibilityLabel`    | `string`                      | —           | Web · Native | Accessible name, especially for icon-only buttons.                                                                     |
| `id`, `testId`, `style` | `CommonProps`                 | —           | Web · Native | Badge identifier, test identifier and style override; the test identifier names the wrapper when children are present. |
| `className`             | `string`                      | —           | Web          | Additional badge classes.                                                                                              |
