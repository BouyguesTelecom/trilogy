---
slug: label
name: Label
family: Typography
familyOrder: 3
order: 4
description: Names a form control, bold, with a size as the only visual option.
---

## Examples

### Basic

A `Label` is bold, in the primary text color, and of size `base` by default. Link it to its control with `htmlFor`, which takes the `id` of the control.

```tsx
<Label htmlFor="email">Email</Label>
```

### Size

`size` is the only visual option of a label.

```tsx
<Label size="lg" htmlFor="email">
  Email
</Label>
```

### In a switch

The `Switch` writes its own `Label` from its `label` prop, linked to the control, so there is no `htmlFor` to write.

```tsx
<Switch label="Enable notifications" />
```

## API Reference

| Prop                 | Type        | Default | Support      | Description                                                                                   |
| -------------------- | ----------- | ------- | ------------ | --------------------------------------------------------------------------------------------- |
| `size`               | `LabelSize` | `base`  | Web · Mobile | Typography size: `xs`, `sm`, `base`, `md`, `lg`, `xl`, `xxl`, `xxxl`, or `xxxxl`.             |
| `htmlFor`            | `string`    | —       | Web          | Identifier of the control the label is linked to; a click on the label activates the control. |
| `children`           | `ReactNode` | —       | Web · Mobile | Text of the label.                                                                            |
| `accessibilityLabel` | `string`    | —       | Web · Mobile | Accessible label announced by assistive technology.                                           |

On Web, a `Label` renders a `label` element. On Native, it renders a text and ignores `htmlFor`: the control it names is pressed through its own container.
