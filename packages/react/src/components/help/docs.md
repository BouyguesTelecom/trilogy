---
slug: help
name: Help
family: Forms
familyOrder: 6
order: 23
description: Displays supporting or validation text below a form control.
---

## Examples

### Basic

Provide a short hint below a control.

```tsx
<Help id="email-help">Use your work address.</Help>
```

### Validation status

Use a semantic status to color validation help; disabled help uses the disabled text color.

```tsx
<>
  <Help status="error">Enter a valid email address.</Help>
  <Help status="success">Email address accepted.</Help>
</>
```

## API Reference

`Help` renders a paragraph on Web with only the `help` base class and optional status/disabled modifier; typography and colors come from its SCSS. Native renders a text node and resolves semantic colors from the active theme. It remains static text and does not announce itself as a live region. Associate it with a control using its `id` and the control's description mechanism.

- **children** (`ReactNode`): Supporting or validation text.
- **status** (`HelpStatus`): Validation color: `success`, `warning`, or `error`; unset uses primary text.
- **disabled** (`boolean`, default `false`): Uses the disabled text color.
- **accessibilityLabel** (`string`): Accessible label when needed.
- **id**, **testId**, **style** (`CommonProps`): Identifier, test identifier and style override.
- **className** (`string`, Web only): Additional CSS classes.
