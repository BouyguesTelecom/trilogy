---
slug: timeline-item
name: TimelineItem
family: Navigation
familyOrder: 5
order: 15
parent: timeline
description: One step of a timeline, with its marker, connector, state text and content.
---

## Examples

### Basic

The `state` decides the marker and the state text written above the content, "Completed", "In progress" or "Upcoming". A `TimelineItemContent` holds the content below it.

```tsx
<Timeline accessibilityLabel="Order tracking">
  <TimelineItem state="completed">
    <TimelineItemContent>
      <Text>Order confirmed</Text>
    </TimelineItemContent>
  </TimelineItem>
  <TimelineItem state="current">
    <TimelineItemContent>
      <Text>Shipped</Text>
    </TimelineItemContent>
  </TimelineItem>
</Timeline>
```

### Status

`status` colors the marker, whatever the `state`; the color alone does not tell the status, so say it in the content.

```tsx
<Timeline accessibilityLabel="Order tracking">
  <TimelineItem state="current" status="warning">
    <TimelineItemContent>
      <Text>Delivery delayed</Text>
    </TimelineItemContent>
  </TimelineItem>
</Timeline>
```

### Custom marker

A `TimelineItemMarker` replaces the default marker.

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

The marker goes on the rail with the connector, wherever the `TimelineItemMarker` is written among the children; without one, the default marker is used. Everything else goes below the state text. The state text is built by the `getStateText` of the `Timeline`, which hides it when it returns an empty text. It must be a direct child of `Timeline`.
