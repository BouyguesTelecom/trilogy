---
slug: timeline-item-marker
name: TimelineItemMarker
family: Navigation
familyOrder: 5
order: 16
parent: timeline
description: The marker of a timeline item, with free content.
---

## Examples

### Basic

Put what you want in a `TimelineItemMarker`, for example an icon, and it replaces the default marker.

```tsx
<Timeline accessibilityLabel="Order tracking">
  <TimelineItem state="current">
    <TimelineItemMarker>
      <TruckIcon />
    </TimelineItemMarker>
    <TimelineItemContent>
      <Text>Shipped</Text>
    </TimelineItemContent>
  </TimelineItem>
</Timeline>
```

## API Reference

The circle is filled with dark blue when the item is completed or current, and with grey when it is upcoming; its content is white. Without children, it shows a check when completed, the position when the `Timeline` is `numbered`, and a dot otherwise. It must be inside a `TimelineItem`.
