---
slug: tab-panels
name: TabPanels
family: Navigation
familyOrder: 5
order: 8
parent: tabs
description: Holds the panels of the tabs.
---

## Examples

### Basic

Put one `TabPanel` per tab in `TabPanels`, in the order of the tabs.

```tsx
<Tabs>
  <TabList accessibilityLabel="Account sections">
    <Tab>Profile</Tab>
    <Tab>Billing</Tab>
  </TabList>
  <TabPanels>
    <TabPanel>
      <Text>Your profile.</Text>
    </TabPanel>
    <TabPanel>
      <Text>Your invoices and payment method.</Text>
    </TabPanel>
  </TabPanels>
</Tabs>
```

## API Reference

`TabPanels` only groups the panels and has no style of its own. Use `style` or `className` to give it a size or a spacing. The `TabPanel` must be direct children, so that panels without `value` are paired with the tabs by position.
