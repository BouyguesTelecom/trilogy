---
slug: tab-panel
name: TabPanel
family: Navigation
familyOrder: 5
order: 9
parent: tabs
description: The content shown when its tab is selected.
---

## Examples

### Basic

A panel holds any content. It is shown when its tab is selected, and is not rendered otherwise.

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

`value` is the `value` of the tab that shows the panel; without it the panel uses its position, from 0. On Web the panel has the `tabpanel` role, is named by its tab and can be focused, so a keyboard user can reach content that has nothing focusable. Its `id` is generated to link it to its tab.
