---
slug: accordion
name: Accordion
family: Actions
familyOrder: 1
order: 3
description: Organizes independently expandable sections of content.
---

## Examples

### Basic

Compose an item with a header and a body. The header renders its own expand icon.

```tsx
<Accordion>
  <AccordionItem>
    <AccordionHeader>Details</AccordionHeader>
    <AccordionBody>More information about this item.</AccordionBody>
  </AccordionItem>
</Accordion>
```

### Independent items

Items open independently; multiple bodies may remain visible.

```tsx
<Accordion>
  <AccordionItem defaultOpen>
    <AccordionHeader>First section</AccordionHeader>
    <AccordionBody>First content.</AccordionBody>
  </AccordionItem>
  <AccordionItem>
    <AccordionHeader>Second section</AccordionHeader>
    <AccordionBody>Second content.</AccordionBody>
  </AccordionItem>
</Accordion>
```

## API Reference

| Prop                                 | Type          | Default | Support      | Description                                                  |
| ------------------------------------ | ------------- | ------- | ------------ | ------------------------------------------------------------ |
| `children`                           | `ReactNode`   | —       | Web · Mobile | Accordion items.                                             |
| `id`, `testId`, `className`, `style` | `CommonProps` | —       | Web · Mobile | Identifiers and style overrides; `className` applies on Web. |
