---
slug: link
name: Link
family: Navigation
familyOrder: 5
order: 4
description: Navigates to a destination, standalone or inside a text.
---

## Examples

### Basic

Provide a destination and a label. The link is underlined and takes the primary color.

```tsx
<Link href="https://example.com">Link</Link>
```

### Inside a text

A link follows the font of the text around it, so it can sit in the middle of a sentence.

```tsx
<Text size="base">
  Read the <Link href="https://example.com">documentation</Link> before you
  start.
</Text>
```

### Color and size

Use `color` and `size` with the same values as `Text`.

```tsx
<div className="preview-stack">
  <Link href="https://example.com" size="lg" color="brand">
    Brand link
  </Link>
  <Link href="https://example.com" size="sm" color="error">
    Error link
  </Link>
</div>
```

### With an icon

Put an icon in the children, before or after the text. It is sized with the text.

```tsx
<Link href="https://example.com" blank>
  Open the site <CheckCircle2 aria-hidden="true" />
</Link>
```

### Router link

`to` is handed to your router component through `routerLink`; without `routerLink` it is used as `href`.

```tsx
<Link to="https://example.com">Link from `to`</Link>
```

## API Reference

The link renders an `<a>` on Web and a pressable text on Mobile, so it works inside a `Text` as well as on its own. Without `size` it inherits the size and font of its surroundings; standalone, wrap it in a `Text` or set `size`. `onClick` receives the click event: `preventDefault()` cancels the navigation on both platforms. A link made only of an icon needs `accessibilityLabel`. On Web, the underline is 2 px thick; Mobile uses the native underline thickness.

| Prop                    | Type                          | Default                       | Support      | Description                                                          |
| ----------------------- | ----------------------------- | ----------------------------- | ------------ | -------------------------------------------------------------------- |
| `children`              | `ReactNode`                   | —                             | Web · Mobile | Text, optionally with an icon.                                       |
| `href`                  | `string`                      | —                             | Web · Mobile | Destination opened by the browser or by `Linking`.                   |
| `to`                    | `string`                      | —                             | Web · Mobile | Router destination handed to `routerLink`; used as `href` without.   |
| `routerLink`            | `ElementType`                 | —                             | Web · Mobile | Router link component: it receives `to` on Web and `href` on Mobile. |
| `color`                 | `TextColor`                   | `primary`                     | Web · Mobile | Link color, as in `Text`.                                            |
| `size`                  | `TextSize`                    | inherits the surrounding text | Web · Mobile | Text size, as in `Text`.                                             |
| `onClick`               | `(event: ClickEvent) => void` | —                             | Web · Mobile | Activation handler; `preventDefault()` cancels the navigation.       |
| `accessibilityLabel`    | `string`                      | —                             | Web · Mobile | Accessible name, required for an icon-only link.                     |
| `id`, `testId`, `style` | `CommonProps`                 | —                             | Web · Mobile | Identifiers and style override.                                      |
| `blank`                 | `boolean`                     | `false`                       | Web          | Opens a new tab with `rel="noopener noreferrer"`.                    |
| `className`             | `string`                      | —                             | Web          | Additional CSS classes.                                              |
