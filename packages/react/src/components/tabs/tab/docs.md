---
slug: tab
name: Tab
family: Navigation
familyOrder: 5
order: 7
parent: tabs
description: One tab of a tab list, with an optional icon and badge.
---

## Examples

### Basic

The children of the tab are its label. The selected tab is bold and underlined.

```tsx
<Tabs>
  <TabList accessibilityLabel="Account sections">
    <Tab>Profile</Tab>
    <Tab>Billing</Tab>
  </TabList>
</Tabs>
```

### Content

The content of a tab is its children, stacked in a column with the same gap. Texts become the label; any other element, such as an icon or a `Sticker`, is kept as it is. A tab that has an icon needs a text, or an `accessibilityLabel`.

```tsx
<Tabs>
  <TabList accessibilityLabel="Account sections">
    <Tab>
      <CheckCircle2 />
      Profile
    </Tab>
    <Tab>
      <CheckCircle2 />
      Billing
    </Tab>
    <Tab>
      <CheckCircle2 />
      Security
    </Tab>
  </TabList>
</Tabs>
```

### Badge

Put a badge, for example a `Sticker`, before the other children. It makes this tab taller only: the content of every tab sits at the bottom, so the icons and the labels of the other tabs stay aligned.

```tsx
<Tabs>
  <TabList accessibilityLabel="Account sections">
    <Tab>
      <CheckCircle2 />
      Profile
    </Tab>
    <Tab>
      <Sticker size="small">New</Sticker>
      <CheckCircle2 />
      Billing
    </Tab>
    <Tab>
      <CheckCircle2 />
      Security
    </Tab>
  </TabList>
</Tabs>
```

### Disabled

`disabled` prevents the tab from being selected and skips it with the arrow keys.

```tsx
<Tabs>
  <TabList accessibilityLabel="Account sections">
    <Tab>Profile</Tab>
    <Tab disabled>Billing</Tab>
    <Tab>Security</Tab>
  </TabList>
</Tabs>
```

## API Reference

`value` identifies the tab and links it to its panel; without it the tab uses its position, from 0. The states are default, hover (Web), selected and disabled. The `id` of the tab is generated to link it to its panel, so it cannot be set. It must be a direct child of `TabList`.
