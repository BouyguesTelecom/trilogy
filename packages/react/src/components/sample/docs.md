---
slug: sample
name: Sample
family: Forms
familyOrder: 6
order: 22
description: Displays example text that supports a form control.
---

## Examples

### Basic

Show an example below a field label.

```tsx
<Sample>name@example.com</Sample>
```

### With an identifier

Give the sample an ID to reference it from the form control's accessible description.

```tsx
<>
  <Input accessibilityLabel="Email" describedBy="email-sample" />
  <Sample id="email-sample">name@example.com</Sample>
</>
```

## API Reference

`Sample` renders a paragraph on Web with only the `sample` class; its typography comes from the component's SCSS. Native renders a text node with the same small, primary typography. It is static text, not an interactive control. Use `id` to associate it as a description and preserve normal text reflow and font scaling.

- **children** (`ReactNode`): Example or supplementary text.
- **accessibilityLabel** (`string`): Accessible label when the visible text is insufficient.
- **id**, **testId**, **style** (`CommonProps`): Identifier, test identifier and style override.
- **className** (`string`, Web only): Additional CSS classes.
