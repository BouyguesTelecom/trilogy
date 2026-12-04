---
slug: field-set
name: FieldSet
family: Forms
familyOrder: 6
order: 7
parent: field
description: Gathers related fields under a legend.
---

## Examples

### Basic

A `FieldSet` gathers related fields. Its `FieldLegend` names the group, and assistive technologies announce it with each field.

```tsx
<FieldSet>
  <FieldLegend>Notifications</FieldLegend>
  <Field orientation="horizontal" justifyContent="space-between">
    <FieldContent>
      <FieldLabel htmlFor="field-set-email">Email</FieldLabel>
    </FieldContent>
    <Switch id="field-set-email" />
  </Field>
</FieldSet>
```

## API Reference

| Prop                 | Type        | Default | Support      | Description                                        |
| -------------------- | ----------- | ------- | ------------ | -------------------------------------------------- |
| `accessibilityLabel` | `string`    | —       | Web · Mobile | Accessible name of the set, when it has no legend. |
| `children`           | `ReactNode` | —       | Web · Mobile | A `FieldLegend` and the fields of the set.         |

It is a `fieldset` on Web, and a group on Native.
