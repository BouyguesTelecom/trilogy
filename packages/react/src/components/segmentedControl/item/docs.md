---
slug: segmented-control-item
name: SegmentedControlItem
family: Actions
familyOrder: 1
order: 18
parent: segmented-control
description: One option of a segmented control.
---

## Examples

### Basic

Each item has a `value`, which is what the control reports and what its `value` selects.

```tsx
<SegmentedControl accessibilityLabel="View" defaultValue="day">
  <SegmentedControlItem value="day">Day</SegmentedControlItem>
  <SegmentedControlItem value="week" disabled>
    Week
  </SegmentedControlItem>
</SegmentedControl>
```

## API Reference

It must be a direct child of `SegmentedControl`. The states are default, hover (Web), selected and disabled; the selected look is the marker of the control, not the item. Use `accessibilityLabel` when the content is not a text.
