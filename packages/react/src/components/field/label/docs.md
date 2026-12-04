---
slug: field-label
name: FieldLabel
family: Forms
familyOrder: 6
order: 4
parent: field
description: Names the control of a field.
---

## Examples

### Basic

A `FieldLabel` is a bold `Label`. Link it to the control with `htmlFor`, so a click on the label activates the control and the control takes it as its name.

```tsx
<Field>
  <FieldLabel htmlFor="field-label-email">Email</FieldLabel>
  <input id="field-label-email" type="email" />
</Field>
```

### Size

`size` is the only visual option, as on a `Label`.

```tsx
<Field>
  <FieldLabel size="lg" htmlFor="field-label-size">
    Email
  </FieldLabel>
  <input id="field-label-size" type="email" />
</Field>
```

## API Reference

| Prop       | Type        | Default | Support      | Description                                                                       |
| ---------- | ----------- | ------- | ------------ | --------------------------------------------------------------------------------- |
| `htmlFor`  | `string`    | —       | Web          | Identifier of the control the label is linked to.                                 |
| `size`     | `LabelSize` | `base`  | Web · Mobile | Typography size: `xs`, `sm`, `base`, `md`, `lg`, `xl`, `xxl`, `xxxl`, or `xxxxl`. |
| `children` | `ReactNode` | —       | Web · Mobile | Text of the label.                                                                |

On Native, `htmlFor` is ignored: the control is pressed through its own container.
