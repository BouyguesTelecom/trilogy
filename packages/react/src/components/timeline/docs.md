---
slug: timeline
name: Timeline
family: Navigation
familyOrder: 5
order: 14
description: Lists the steps of a process with markers and connectors, vertically or horizontally.
---

## Examples

### Basic

Put one `TimelineItem` per step in `Timeline`, with its `state`: `completed`, `current` or `upcoming` (the default). The item writes its state text by itself, `Completed`, `In progress` or `Upcoming`, and draws its marker: a check when completed, a white dot when current, a small grey dot when upcoming. Put your own content in a `TimelineItemContent`, below the state text.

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
  <TimelineItem>
    <TimelineItemContent>
      <Text>Delivered</Text>
    </TimelineItemContent>
  </TimelineItem>
</Timeline>
```

### Horizontal

`orientation="horizontal"` lays the items out in a row that shares the width.

```tsx
<Timeline orientation="horizontal" accessibilityLabel="Order tracking">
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
  <TimelineItem>
    <TimelineItemContent>
      <Text>Delivered</Text>
    </TimelineItemContent>
  </TimelineItem>
</Timeline>
```

### Numbered

`numbered` on the `Timeline` writes the position, from 1, in the markers of the current and upcoming items, so it is never written by hand. A completed item keeps its check.

```tsx
<Timeline numbered accessibilityLabel="Order tracking">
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
  <TimelineItem>
    <TimelineItemContent>
      <Text>Delivered</Text>
    </TimelineItemContent>
  </TimelineItem>
</Timeline>
```

### Custom marker

A `TimelineItemMarker` in an item replaces its default marker with what you put in it, whatever the state.

```tsx
<Timeline accessibilityLabel="Order tracking">
  <TimelineItem state="completed">
    <TimelineItemMarker>
      <ParcelIcon />
    </TimelineItemMarker>
    <TimelineItemContent>
      <Text>Order confirmed</Text>
    </TimelineItemContent>
  </TimelineItem>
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

### Status

`status` on a `TimelineItem` colors its marker with `information`, `warning`, `success` or `error`, whatever its `state`. It is separate from `state`, which tells the progress.

```tsx
<Timeline accessibilityLabel="Order tracking">
  <TimelineItem state="completed" status="success">
    <TimelineItemContent>
      <Text>Payment accepted</Text>
    </TimelineItemContent>
  </TimelineItem>
  <TimelineItem state="current" status="error">
    <TimelineItemContent>
      <Text>Delivery failed</Text>
    </TimelineItemContent>
  </TimelineItem>
</Timeline>
```

### Translation

The state texts are in English by default. Translate them with `getStateText` on `Timeline`, which receives the state and the status of the item, and returns an empty text to hide one.

```tsx
<Timeline
  accessibilityLabel="Suivi de commande"
  getStateText={(state) =>
    ({ completed: "Terminé", current: "En cours", upcoming: "À venir" })[state]
  }
>
  <TimelineItem state="completed">
    <TimelineItemContent>
      <Text>Commande confirmée</Text>
    </TimelineItemContent>
  </TimelineItem>
</Timeline>
```

## API Reference

`Timeline` counts its items, which must be its direct children, and gives each one its position. The connector links an item to the next one and is dark after a completed or current item, grey after an upcoming one; the last item has none. The current item is the current step. The markers are hidden from assistive technologies, which read the state text and the content of each item.
