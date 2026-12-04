---
slug: alert
name: Alert
family: Feedback
familyOrder: 2
order: 1
description: Communicates contextual information, success, warnings, or errors.
---

## Examples

### Basic

Show a concise success message in context.

```tsx
<Alert status="success" title="Saved" description="Your changes were saved." />
```

### Status variants

Choose the status that best communicates the message.

```tsx
<div className="preview-stack">
  <Alert
    status="information"
    title="Information"
    description="A new version is available."
  />
  <Alert
    status="success"
    title="Success"
    description="Your changes were saved."
  />
  <Alert
    status="warning"
    title="Warning"
    description="Review this information."
  />
  <Alert status="error" title="Error" description="Something went wrong." />
</div>
```

### Icon

Provide a decorative icon alongside the message.

```tsx
<Alert
  status="success"
  icon={<CheckCircle2 aria-hidden="true" />}
  title="Profile updated"
  description="Your changes are saved."
/>
```

### HTML semantics

Choose the HTML tags of text content on Web; Native keeps its existing text elements.

```tsx
<Alert
  status="information"
  title="Maintenance"
  description="Service resumes shortly."
  markupTitle="h2"
  markupDescription="p"
/>
```

## API Reference

Alerts use `role="alert"` on Web and `accessibilityRole="alert"` on Native. Heading tags retain their semantics inside the alert; Native text titles use the header role. Hide decorative icons from assistive technologies.

| Prop                    | Type          | Default                               | Support      | Description                                 |
| ----------------------- | ------------- | ------------------------------------- | ------------ | ------------------------------------------- |
| `title`                 | `ReactNode`   | —                                     | Web · Native | Optional title before the description.      |
| `description`           | `ReactNode`   | —                                     | Web · Native | Optional supporting message.                |
| `icon`                  | `ReactNode`   | —                                     | Web · Native | Optional icon before the message.           |
| `status`                | `AlertStatus` | unset on Web; `information` on Native | Web · Native | Visual status.                              |
| `id`, `testId`, `style` | `CommonProps` | —                                     | Web · Native | Identifiers and style override.             |
| `className`             | `string`      | —                                     | Web          | Additional CSS classes.                     |
| `markupTitle`           | `AlertMarkup` | `p`                                   | Web          | Title text element: `p` or `h2`–`h6`.       |
| `markupDescription`     | `AlertMarkup` | `p`                                   | Web          | Description text element: `p` or `h2`–`h6`. |

The markup props apply to string and numeric content. Custom React nodes are rendered unchanged.
