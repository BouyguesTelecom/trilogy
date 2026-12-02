---
slug: countdown
name: Countdown
family: Feedback
familyOrder: 2
order: 6
description: Displays the remaining time until a deadline.
---

## Examples

### Basic

Provide a deadline and choose the units to display.

```tsx
<Countdown
  deadline={new Date("2030-05-24T18:00:00")}
  format={CountdownFormat.DAY_HOUR_MIN}
/>
```

### Size and background

Use a smaller size or override the background with an existing semantic color.

```tsx
<Countdown
  deadline={new Date("2030-05-24T18:00:00")}
  size="small"
  background="brand-subtle"
/>
```

## API Reference

The countdown is a timer (`role="timer"` on Web, `accessibilityRole="timer"` on Mobile) named by `label`. It is not a live region, so screen readers do not announce every second; users read the remaining time by moving to it.

The countdown updates while mounted and stops at zero. The first displayed unit includes omitted larger units (for example, hours can exceed 24); the remaining time is rounded up to the smallest displayed unit. An invalid date displays zero. Use an ISO date with an explicit time zone when the deadline must represent the same instant for everyone.

| Prop                                 | Type               | Default            | Support      | Description                                                  |
| ------------------------------------ | ------------------ | ------------------ | ------------ | ------------------------------------------------------------ |
| `deadline`                           | `Date`             | —                  | Web · Mobile | Date and time when the countdown reaches zero.               |
| `format`                             | `CountdownFormat`  | `DAY_HOUR_MIN_SEC` | Web · Mobile | Visible units: days, hours, minutes and/or seconds.          |
| `size`                               | `CountdownSize`    | `default`          | Web · Mobile | `default` or `small`.                                        |
| `background`                         | `BackgroundColors` | `accent-subtle`    | Web · Mobile | Semantic background override.                                |
| `label`                              | `string`           | `Countdown`        | Web · Mobile | Accessible name of the timer; translate it for your locale.  |
| `id`, `testId`, `className`, `style` | `CommonProps`      | —                  | Web · Mobile | Identifiers and style overrides; `className` applies on Web. |
