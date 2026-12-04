export const defaultLabelText = (step: number, count: number): string =>
  `Step ${step} of ${count}`

export const getDisplayedStep = (value: number, count: number): number =>
  Math.min(Math.max(value, 1), count)
