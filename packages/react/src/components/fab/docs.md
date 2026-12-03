---
slug: fab
name: Fab
family: Actions
familyOrder: 1
order: 16
description: Floating action button that expands to show its label.
---

## Examples

### Basic

Provide an icon and a label. The Fab is a 56 by 56 button that expands to show its label on hover or focus on Web, and on long press on Mobile.

```tsx
<Fab icon={<CheckCircle2 />}>New conversation</Fab>
```

### Extended

Set `extended` to keep the label visible.

```tsx
<Fab icon={<CheckCircle2 />} extended>
  New conversation
</Fab>
```

### Delay and timeout

`delay` waits before the label expands (the long-press duration on Mobile) and `timeout` collapses it by itself after an amount of time.

```tsx
<Fab icon={<CheckCircle2 />} delay={500} timeout={3000}>
  New conversation
</Fab>
```

### Icon only

Without a label, name the button with `accessibilityLabel`.

```tsx
<Fab icon={<CheckCircle2 />} accessibilityLabel="New conversation" />
```

### Placement

`placement` takes numeric offsets from the `top`, `right`, `bottom` and `left` edges of the closest positioned parent. Add `fixed` to pin it to the screen instead: it stays in place while the content scrolls.

```tsx
<div style={{ position: "relative", height: 160 }}>
  <Fab icon={<CheckCircle2 />} placement={{ bottom: 16, right: 16 }}>
    New conversation
  </Fab>
</div>
```

### Disabled

A disabled Fab does not expand and cannot be activated.

```tsx
<Fab icon={<CheckCircle2 />} disabled>
  New conversation
</Fab>
```

## API Reference

The Fab is a button. Its label stays available to assistive technology while collapsed, so it names the button; without a label, set `accessibilityLabel`. On Web, hover or focus expands it, and Escape collapses it. On Mobile, a long press (`delay`, 500 ms by default) expands it, a tap activates and collapses it, and `timeout` collapses it by itself. With `placement`, it is positioned absolutely inside its closest positioned parent, so the parent must have a size. With `fixed`, it is pinned to the screen (`position: fixed` on Web); on Mobile it is rendered in the overlay portal, which requires `OverlayPortalProvider` at the application root.

| Prop                    | Type                                                    | Default                      | Support      | Description                                                                                                            |
| ----------------------- | ------------------------------------------------------- | ---------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `children`              | `ReactNode`                                             | —                            | Web · Mobile | Label shown when the Fab is extended.                                                                                  |
| `icon`                  | `ReactNode`                                             | —                            | Web · Mobile | Always visible content, usually an icon.                                                                               |
| `extended`              | `boolean`                                               | uncontrolled                 | Web · Mobile | Shows the label. Controls the expansion when set.                                                                      |
| `defaultExtended`       | `boolean`                                               | `false`                      | Web · Mobile | Initial expansion when uncontrolled.                                                                                   |
| `onExtendedChange`      | `(extended: boolean, event?: InteractionEvent) => void` | —                            | Web · Mobile | Reports a requested expansion change with the next value, then the causing event (`undefined` when a timer causes it). |
| `disabled`              | `boolean`                                               | `false`                      | Web · Mobile | Prevents activation and applies disabled styling.                                                                      |
| `placement`             | `{ top?, right?, bottom?, left? }`                      | not positioned               | Web · Mobile | Numeric offsets from the edges of the closest positioned parent.                                                       |
| `delay`                 | `number`                                                | none on Web; `500` on Mobile | Web · Mobile | Milliseconds before the label expands, or the long-press duration on Mobile.                                           |
| `timeout`               | `number`                                                | stays expanded               | Web · Mobile | Milliseconds after which an expanded Fab collapses by itself.                                                          |
| `onClick`               | `(event: ClickEvent) => void`                           | —                            | Web · Mobile | Activation handler.                                                                                                    |
| `accessibilityLabel`    | `string`                                                | —                            | Web · Mobile | Accessible name, required for an icon-only Fab.                                                                        |
| `id`, `testId`, `style` | `CommonProps`                                           | —                            | Web · Mobile | Identifiers and style override.                                                                                        |
| `fixed`                 | `boolean`                                               | `false`                      | Web · Mobile | Pins the Fab to the screen so it stays in place while the content scrolls. Applies with `placement`.                   |
| `className`             | `string`                                                | —                            | Web          | Additional CSS classes.                                                                                                |
