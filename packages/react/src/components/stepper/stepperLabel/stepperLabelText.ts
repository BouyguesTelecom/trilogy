export const defaultLabelText = (step: number, count: number): string =>
  `Step ${step} of ${count}`

/** The active step kept between the first and the last one, so the text never reads "Step 0" or "Step 9 of 4". */
export const getDisplayedStep = (value: number, count: number): number =>
  Math.min(Math.max(value, 1), count)
