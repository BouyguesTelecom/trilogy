---
slug: tabs
name: Tabs
family: Navigation
familyOrder: 5
order: 5
description: Switches between related panels of content, one tab at a time.
---

## Examples

### Basic

Compose a `TabList` of `Tab` with `TabPanels` of `TabPanel`. Without `value`, a tab and a panel are paired by their position: the first tab shows the first panel. The first tab is selected at the start.

```tsx
<Tabs>
  <TabList accessibilityLabel="Account sections">
    <Tab>Profile</Tab>
    <Tab>Billing</Tab>
    <Tab>Security</Tab>
  </TabList>
  <TabPanels>
    <TabPanel>
      <Text>Your profile.</Text>
    </TabPanel>
    <TabPanel>
      <Text>Your invoices and payment method.</Text>
    </TabPanel>
    <TabPanel>
      <Text>Your password and devices.</Text>
    </TabPanel>
  </TabPanels>
</Tabs>
```

### Selected tab

`defaultValue` chooses the tab that starts selected, by its position (from 0) or by its `value`. Pass `value` and `onValueChange` instead to control the selection yourself.

```tsx
<Tabs defaultValue={1}>
  <TabList accessibilityLabel="Account sections">
    <Tab>Profile</Tab>
    <Tab>Billing</Tab>
    <Tab>Security</Tab>
  </TabList>
  <TabPanels>
    <TabPanel>
      <Text>Your profile.</Text>
    </TabPanel>
    <TabPanel>
      <Text>Your invoices and payment method.</Text>
    </TabPanel>
    <TabPanel>
      <Text>Your password and devices.</Text>
    </TabPanel>
  </TabPanels>
</Tabs>
```

### Values

Give a `value` to a tab and to its panel when they are not in the same order, or when you want to select one by name. The panels can then be written in any order.

```tsx
<Tabs defaultValue="billing">
  <TabList accessibilityLabel="Account sections">
    <Tab value="profile">Profile</Tab>
    <Tab value="billing">Billing</Tab>
  </TabList>
  <TabPanels>
    <TabPanel value="billing">
      <Text>Your invoices and payment method.</Text>
    </TabPanel>
    <TabPanel value="profile">
      <Text>Your profile.</Text>
    </TabPanel>
  </TabPanels>
</Tabs>
```

## API Reference

`Tabs` holds the selection and nothing else: its look comes from `TabList` and `Tab`. `onValueChange(value, event)` reports the chosen tab with the click, press or key press that chose it, and is not called for the tab that is already selected. The `value` of a tab without one is its position among the tabs, from 0, and a panel without one takes its position among the panels. Only the panel of the selected tab is rendered. On Web the list is a `tablist` in which the arrow keys move the focus, `Home` and `End` reach the first and the last tab, and `Enter` or `Space` selects the focused tab; only the selected tab is in the tab sequence and the panel can be focused. On Native each tab is a `tab` with its selected and disabled state.
