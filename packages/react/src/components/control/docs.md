---
slug: control
name: Control
family: Forms
familyOrder: 6
order: 21
description: Frames an input or textarea and its visual states.
---

## Examples

### Basic

Wrap a form field in the shared control frame.

```tsx
<Control>
  <input aria-label="Email" />
</Control>
```

### Validation status

Apply semantic border states with `status`.

```tsx
<Control status="error">
  <input aria-label="Email" />
</Control>
```

## API Reference

`Control` provides the shared visual frame used by `Input` and `Textarea`. On Web it renders a `<div>` with the `control` class and state attributes. Native renders a themed React Native `View`.

- **children** (`ReactNode`): Field or add-on content.
- **status** (`ControlStatus`): Semantic border state: `success`, `warning`, or `error`.
- **disabled** (`boolean`, default `false`): Uses the disabled border state.
- **focused** (`boolean`, Native only): Uses the focused border state.
- **counter** (`boolean`, Native only): Applies textarea counter layout behavior.
- **id**, **testId**, **style** (`CommonProps`): Identifier, test identifier and style override.
- **className** (`string`, Web only): Additional CSS classes.
