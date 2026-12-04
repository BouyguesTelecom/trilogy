---
slug: tab-list
name: TabList
family: Navigation
familyOrder: 5
order: 6
parent: tabs
description: The strip of tabs, with their alignment, width and color.
---

## Examples

### Basic

Put the `Tab` directly inside the list. Give it an `accessibilityLabel` that names what the tabs switch between.

```tsx
<Tabs>
  <TabList accessibilityLabel="Account sections">
    <Tab>Profile</Tab>
    <Tab>Billing</Tab>
    <Tab>Security</Tab>
  </TabList>
</Tabs>
```

### Align

When the tabs do not fill the width, `align` places them at the `start`, the `center` (default) or the `end`.

```tsx
<div className="preview-stack">
  <Tabs>
    <TabList align="start" accessibilityLabel="Start">
      <Tab>Profile</Tab>
      <Tab>Billing</Tab>
    </TabList>
  </Tabs>
  <Tabs>
    <TabList align="end" accessibilityLabel="End">
      <Tab>Profile</Tab>
      <Tab>Billing</Tab>
    </TabList>
  </Tabs>
</div>
```

### Full width

`fullWidth` makes every tab grow so that together they fill the width.

```tsx
<Tabs>
  <TabList fullWidth accessibilityLabel="Account sections">
    <Tab>Profile</Tab>
    <Tab>Billing</Tab>
    <Tab>Security</Tab>
  </TabList>
</Tabs>
```

### Color

`color` colors the text, the icon and the underline of every tab with the text colors. Use `inverse` on a dark background.

```tsx
<div style={{ padding: 16, background: "#0a2c3f" }}>
  <Tabs>
    <TabList color="inverse" accessibilityLabel="Account sections">
      <Tab>Profile</Tab>
      <Tab>Billing</Tab>
      <Tab>Security</Tab>
    </TabList>
  </Tabs>
</div>
```

### Overflow

When the tabs do not fit, an arrow appears on each side and the tabs are cut before it. The arrow scrolls the tabs, and the selected tab is brought into view when it changes.

```tsx
<div style={{ width: 280 }}>
  <Tabs>
    <TabList accessibilityLabel="Account sections">
      <Tab>Profile</Tab>
      <Tab>Billing</Tab>
      <Tab>Security</Tab>
      <Tab>Notifications</Tab>
      <Tab>Integrations</Tab>
    </TabList>
  </Tabs>
</div>
```

## API Reference

The arrows are automatic and are hidden from assistive technologies: the tabs are reached with the arrow keys or the screen reader, which bring them into view. Replace the `<` and `>` of the arrows with `previousIcon` and `nextIcon`. Without `fullWidth` the tabs keep their own width and `align` places them; with it, the tabs share the width and never get narrower than their content. `color` is applied to every `Tab` of the list.
