---
slug: price
name: Price
family: Typography
familyOrder: 3
order: 3
description: Displays an amount with its cents, period, mention, label and old amount.
---

## Examples

### Basic

Provide an `amount`. The cents are shown when the amount has some.

```tsx
<Price amount={24.99} />
```

### Sizes

`size` goes from `base` to `xxxxl`. The cents, the period and the mention scale
with the amount.

```tsx
<div className="preview-stack">
  <Price amount={24.99} size="base" />
  <Price amount={24.99} size="lg" />
  <Price amount={24.99} size="xxl" />
  <Price amount={24.99} size="xxxxl" />
</div>
```

### Cents

`cents` controls the cents. `auto` shows them only when the amount has some.
`always` shows them even when they are `00` or `01`, and `never` shows the
integer part only.

```tsx
<div className="preview-stack">
  <Price amount={24} />
  <Price amount={24} cents="always" />
  <Price amount={24.01} />
  <Price amount={24.99} cents="never" />
</div>
```

### Label, old amount and period

`label` is displayed above the price, `oldAmount` is struck through before the
amount, and `period` adds `/<period>` after the cents.

```tsx
<Price label="From" amount={24.99} oldAmount={30} period="month" />
```

### Mention

`mention` is displayed next to the cents, for example to refer to a footnote.

```tsx
<Price amount={1000} mention="(1)" period="months" />
```

### Inline

`variant="inline"` puts the whole price on one line, at the size of the amount.

```tsx
<Price
  label="From"
  amount={24.99}
  oldAmount={30}
  period="month"
  variant="inline"
/>
```

### Color

`color` uses the same values as `Text`.

```tsx
<div className="preview-stack">
  <Price amount={24.99} color="brand" />
  <Price amount={24.99} color="error" />
</div>
```

## API Reference

The price is read as one text by assistive technologies, for example
`From 30 € /month 24.99 € /month (1)`: the amount is written with a dot and can
be replaced with `accessibilityLabel` for a localized reading. The old amount is
crossed out by a diagonal line. `cents` rounds to the nearest cent, so
`24.999` is shown as `25` in `auto`.

| Prop                    | Type           | Default   | Support      | Description                                                            |
| ----------------------- | -------------- | --------- | ------------ | ---------------------------------------------------------------------- |
| `amount`                | `number`       | —         | Web · Mobile | Amount to display, for example `24.99`.                                |
| `oldAmount`             | `number`       | —         | Web · Mobile | Former amount, struck through before the amount.                       |
| `label`                 | `string`       | —         | Web · Mobile | Text displayed above the price.                                        |
| `size`                  | `PriceSize`    | `xxl`     | Web · Mobile | `base`, `md`, `lg`, `xl`, `xxl`, `xxxl` or `xxxxl`.                    |
| `variant`               | `PriceVariant` | `default` | Web · Mobile | `default` stacks the cents and the period, `inline` uses one line.     |
| `color`                 | `TextColor`    | `primary` | Web · Mobile | Price color, as in `Text`.                                             |
| `cents`                 | `PriceCents`   | `auto`    | Web · Mobile | `auto` when the amount has cents, `always` even `00` or `01`, `never`. |
| `period`                | `string`       | —         | Web · Mobile | Billing period displayed as `/<period>`.                               |
| `mention`               | `string`       | —         | Web · Mobile | Reference displayed next to the cents, for example `(1)`.              |
| `currency`              | `string`       | `€`       | Web · Mobile | Currency symbol displayed before the cents.                            |
| `accessibilityLabel`    | `string`       | —         | Web · Mobile | Accessible name replacing the generated text.                          |
| `id`, `testId`, `style` | `CommonProps`  | —         | Web · Mobile | Identifiers and style override.                                        |
| `className`             | `string`       | —         | Web          | Additional CSS classes.                                                |
