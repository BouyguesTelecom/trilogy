import { describe, expect, it } from "vitest"

import {
  getClosestThumb,
  getKeyTarget,
  getThumbBounds,
  moveThumb,
  normalizeValues,
  ratioToValue,
  snapToStep,
  valueToRatio,
} from "./sliderMath"

const scale = { min: 0, max: 100, step: 1, minStepsBetweenThumbs: 0 }

describe("sliderMath", () => {
  it("snaps to the closest step and bounds, without float drift", () => {
    expect(snapToStep(33.4, scale)).toBe(33)
    expect(snapToStep(-5, scale)).toBe(0)
    expect(snapToStep(140, scale)).toBe(100)
    expect(snapToStep(0.3, { ...scale, max: 1, step: 0.1 })).toBe(0.3)
    expect(snapToStep(7, { ...scale, min: 5, step: 5 })).toBe(5)
  })

  it("converts between ratios and values", () => {
    expect(valueToRatio(25, scale)).toBe(0.25)
    expect(valueToRatio(5, { ...scale, min: 5, max: 5 })).toBe(0)
    expect(ratioToValue(0.5, scale)).toBe(50)
    expect(ratioToValue(2, scale)).toBe(100)
  })

  it("normalizes values: default thumb, snapping, ordering and spacing", () => {
    expect(normalizeValues(undefined, scale)).toEqual([0])
    expect(normalizeValues([], scale)).toEqual([0])
    expect(normalizeValues([80.4, 20], scale)).toEqual([20, 80])
    expect(
      normalizeValues([10, 12], { ...scale, minStepsBetweenThumbs: 5 })
    ).toEqual([10, 15])
  })

  it("bounds a thumb by its neighbours", () => {
    const spaced = { ...scale, minStepsBetweenThumbs: 2 }
    expect(getThumbBounds([20, 50, 80], 1, spaced)).toEqual({
      lower: 22,
      upper: 78,
    })
    expect(getThumbBounds([20, 50, 80], 0, spaced)).toEqual({
      lower: 0,
      upper: 48,
    })
    expect(getThumbBounds([20], 0, spaced)).toEqual({ lower: 0, upper: 100 })
  })

  it("moves a thumb without crossing and keeps the array when unchanged", () => {
    const values = [20, 80]
    expect(moveThumb(values, 0, 90, scale)).toEqual([80, 80])
    expect(moveThumb(values, 1, 10, scale)).toEqual([20, 20])
    expect(moveThumb(values, 0, 20.2, scale)).toBe(values)
    expect(moveThumb([5], 0, 500, scale)).toEqual([100])
  })

  it("picks the closest thumb, and the movable one when stacked", () => {
    expect(getClosestThumb([20, 80], 30)).toBe(0)
    expect(getClosestThumb([20, 80], 70)).toBe(1)
    expect(getClosestThumb([50, 50], 70)).toBe(1)
    expect(getClosestThumb([50, 50], 10)).toBe(0)
  })

  it("maps keys to targets", () => {
    const bounds = { lower: 10, upper: 90 }
    expect(getKeyTarget("ArrowRight", 50, bounds, scale)).toBe(51)
    expect(getKeyTarget("ArrowDown", 50, bounds, scale)).toBe(49)
    expect(getKeyTarget("PageUp", 50, bounds, scale)).toBe(60)
    expect(getKeyTarget("PageDown", 50, bounds, scale)).toBe(40)
    expect(getKeyTarget("Home", 50, bounds, scale)).toBe(10)
    expect(getKeyTarget("End", 50, bounds, scale)).toBe(90)
    expect(getKeyTarget("a", 50, bounds, scale)).toBeNull()
  })
})
