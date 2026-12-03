---
slug: slider
name: Slider
family: Actions
familyOrder: 1
order: 15
description: Selects a value or a range of values by dragging a thumb.
---

## Examples

### Basic

Pass the thumb values in `defaultValue`. One item gives a single thumb.

```tsx
<Slider defaultValue={[33]} max={100} step={1} label="Volume" />
```

### Range

Add items to `defaultValue` to get more thumbs: two for a range, three or more for several handles. Thumbs never cross each other; use `minStepsBetweenThumbs` to keep them apart.

```tsx
<Slider defaultValue={[20, 80]} label="Price" minStepsBetweenThumbs={5} />
```

### Size

Choose the track thickness with `size`: `default` or `small`.

```tsx
<Slider defaultValue={[40]} size="small" label="Brightness" />
```

### Marks

Display values below the track with `marks`. Each mark has a `value` and an optional `label`.

```tsx
<Slider
  defaultValue={[37]}
  label="Temperature"
  marks={[
    { value: 0, label: "0°C" },
    { value: 20, label: "20°C" },
    { value: 37, label: "37°C" },
    { value: 100, label: "100°C" },
  ]}
/>
```

### Disabled

Use `disabled` to prevent interaction.

```tsx
<Slider defaultValue={[50]} label="Budget" disabled />
```

## API Reference

On Native, the drag runs on the UI thread with `react-native-gesture-handler` and `react-native-reanimated`, which must be installed, and the application root must be wrapped in `GestureHandlerRootView`. The drag is claimed from the first touch, so a horizontal move on the slider does not trigger the screen's swipe-back gesture. Every thumb is a `slider` that follows the WAI-ARIA slider pattern: arrow keys move it by `step`, `PageUp` and `PageDown` by a tenth of the range, `Home` and `End` to its lowest and highest allowed value. Its `aria-valuemin` and `aria-valuemax` follow its neighbours, so a thumb never announces a value it cannot reach. Name the slider with `label` or `accessibilityLabel`; with several thumbs, give each one a name with `thumbLabels`. Use `getValueText` to speak a unit. On Native, each thumb is `adjustable` and exposes increment and decrement actions. `onValueChange` fires while moving and `onValueCommit` when the interaction ends. With `name`, Web renders one hidden input per thumb so the values are submitted with a form.

| Prop                                 | Type                                                  | Default   | Support      | Description                                                                                                         |
| ------------------------------------ | ----------------------------------------------------- | --------- | ------------ | ------------------------------------------------------------------------------------------------------------------- |
| `value`                              | `number[]`                                            | —         | Web · Mobile | Controlled thumb values, one item per thumb.                                                                        |
| `defaultValue`                       | `number[]`                                            | `[min]`   | Web · Mobile | Initial values when uncontrolled.                                                                                   |
| `onValueChange`                      | `(value: number[], event?: InteractionEvent) => void` | —         | Web · Mobile | Reports the values while a thumb moves, then the event that moved it (`undefined` while a Native gesture drags).    |
| `onValueCommit`                      | `(value: number[], event?: InteractionEvent) => void` | —         | Web · Mobile | Reports the final values when the interaction ends, then the ending event (`undefined` when a Native gesture ends). |
| `min`                                | `number`                                              | `0`       | Web · Mobile | Lowest value.                                                                                                       |
| `max`                                | `number`                                              | `100`     | Web · Mobile | Highest value.                                                                                                      |
| `step`                               | `number`                                              | `1`       | Web · Mobile | Increment between two values.                                                                                       |
| `minStepsBetweenThumbs`              | `number`                                              | `0`       | Web · Mobile | Minimum number of steps between two thumbs.                                                                         |
| `size`                               | `SliderSize`                                          | `default` | Web · Mobile | Track thickness: `default` or `small`.                                                                              |
| `disabled`                           | `boolean`                                             | `false`   | Web · Mobile | Prevents interaction.                                                                                               |
| `label`                              | `string`                                              | —         | Web · Mobile | Visible label that names the slider.                                                                                |
| `marks`                              | `SliderMark[]`                                        | —         | Web · Mobile | Values displayed below the track (`value`, optional `label`).                                                       |
| `thumbLabels`                        | `string[]`                                            | —         | Web · Mobile | Accessible name of each thumb.                                                                                      |
| `getValueText`                       | `(value: number, index: number) => string`            | —         | Web · Mobile | Spoken text of a thumb value; defaults to the mark label.                                                           |
| `accessibilityLabel`                 | `string`                                              | —         | Web · Mobile | Accessible name when there is no visible label.                                                                     |
| `name`                               | `string`                                              | —         | Web          | Form field name; one hidden input per thumb.                                                                        |
| `id`, `testId`, `className`, `style` | `CommonProps`                                         | —         | Web · Mobile | Identifiers and style overrides; `className` applies on Web.                                                        |
