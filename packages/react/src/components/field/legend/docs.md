---
slug: field-legend
name: FieldLegend
family: Forms
familyOrder: 6
order: 8
parent: field
description: Names a set of fields.
---

## Examples

### Basic

Put a `FieldLegend` first in a `FieldSet`.

```tsx
<FieldSet>
  <FieldLegend>Notifications</FieldLegend>
  <Field orientation="horizontal" justifyContent="space-between">
    <FieldContent>
      <FieldLabel htmlFor="field-legend-email">Email</FieldLabel>
    </FieldContent>
    <Switch id="field-legend-email" />
  </Field>
</FieldSet>
```

## API Reference

It is a `legend` on Web, in bold like a label, and a bold text on Native.
