---
slug: timeline-item-content
name: TimelineItemContent
family: Navigation
familyOrder: 5
order: 17
parent: timeline
description: A wrapper for the content of a timeline item, below its state text.
---

## Examples

### Basic

Put what you want in a `TimelineItemContent`: a title, a description, a link.

```tsx
<Timeline accessibilityLabel="Order tracking">
  <TimelineItem state="current">
    <TimelineItemContent>
      <Title level={4}>Shipped</Title>
      <Text>Your parcel left the warehouse.</Text>
      <Link href="/tracking">Track my parcel</Link>
    </TimelineItemContent>
  </TimelineItem>
</Timeline>
```

## API Reference

It stacks its children with a small gap, below the state text of the item. It is optional: other children of a `TimelineItem` are shown the same way, without the wrapper.
