---
slug: segmented-control
name: SegmentedControl
family: Actions
familyOrder: 1
order: 17
description: Groups exclusive options; a marker slides to the selected one.
---

## Examples

### Basic

Place one `SegmentedControlItem` per option directly inside the control. `defaultValue` selects the item that starts selected, and `onValueChange` reports the chosen `value`.

```tsx
<SegmentedControl accessibilityLabel="View" defaultValue="day">
  <SegmentedControlItem value="day">Day</SegmentedControlItem>
  <SegmentedControlItem value="week">Week</SegmentedControlItem>
  <SegmentedControlItem value="month">Month</SegmentedControlItem>
</SegmentedControl>
```

### Disabled

`disabled` on the control turns every item off. Put it on a `SegmentedControlItem` to turn only that option off.

```tsx
<div className="preview-stack">
  <SegmentedControl accessibilityLabel="View" defaultValue="day">
    <SegmentedControlItem value="day">Day</SegmentedControlItem>
    <SegmentedControlItem value="week" disabled>
      Week
    </SegmentedControlItem>
    <SegmentedControlItem value="month">Month</SegmentedControlItem>
  </SegmentedControl>
  <SegmentedControl accessibilityLabel="View" defaultValue="day" disabled>
    <SegmentedControlItem value="day">Day</SegmentedControlItem>
    <SegmentedControlItem value="week">Week</SegmentedControlItem>
  </SegmentedControl>
</div>
```

## API Reference

Pass `value` and `onValueChange` instead of `defaultValue` to drive the selection from your own state. The marker slides to the selected item and the text color follows, over 250ms; with reduced motion enabled the change is instant. On Web the items share the width equally and the control can be driven with the arrow keys, `Home` and `End`; on Native the control takes the full width. `onValueChange` is not called for the item that is already selected.
