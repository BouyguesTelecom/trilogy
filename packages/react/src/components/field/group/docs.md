---
slug: field-group
name: FieldGroup
family: Forms
familyOrder: 6
order: 9
parent: field
description: Stacks several fields or sets of fields.
---

## Examples

### Basic

A `FieldGroup` stacks fields with more space between them than inside a field.

```tsx
<FieldGroup>
  <Field>
    <FieldLabel htmlFor="field-group-first">First name</FieldLabel>
    <input id="field-group-first" />
  </Field>
  <Field>
    <FieldLabel htmlFor="field-group-last">Last name</FieldLabel>
    <input id="field-group-last" />
  </Field>
</FieldGroup>
```

## API Reference

It takes the full width and stacks its children in a column.
