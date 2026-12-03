import { describe, expect, it } from "vitest"

import { TextColor } from "../text/text.types"
import {
  getRatio,
  getSegmentColor,
  getSegments,
  getTotal,
  PROGRESS_BAR_COLORS,
} from "./progressBarMath"

const scale = { min: 0, max: 100 }

describe("getSegments", () => {
  it("gives each segment its share of the scale", () => {
    expect(getSegments([25, 50], scale).map((s) => s.ratio)).toEqual([
      0.25, 0.5,
    ])
  })

  it("never goes past max: the last segment is cut", () => {
    expect(getSegments([60, 60, 10], scale).map((s) => s.ratio)).toEqual([
      0.6, 0.4, 0,
    ])
  })

  it("counts negative and invalid items as 0", () => {
    expect(
      getSegments([-5, Number.NaN, 20], scale).map((s) => s.ratio)
    ).toEqual([0, 0, 0.2])
  })

  it("measures the sizes against the range, not against max", () => {
    expect(getSegments([25], { min: 50, max: 150 })[0].ratio).toBe(0.25)
  })

  it("returns empty segments when the range is empty", () => {
    expect(getSegments([10], { min: 10, max: 10 })[0].ratio).toBe(0)
  })
})

describe("getTotal", () => {
  it("adds the segments to min", () => {
    expect(getTotal([10, 20], scale)).toBe(30)
    expect(getTotal([10, 20], { min: 40, max: 140 })).toBe(70)
  })

  it("stops at max", () => {
    expect(getTotal([80, 80], scale)).toBe(100)
  })

  it("adds the sizes without floating point drift", () => {
    expect(getTotal([56], scale)).toBe(56)
    expect(getTotal([0.1, 0.2], { min: 0, max: 1 })).toBeCloseTo(0.3, 10)
  })

  it("is min without segments", () => {
    expect(getTotal([], { min: 5, max: 50 })).toBe(5)
  })
})

describe("getRatio", () => {
  it.each([
    [0, 0],
    [50, 0.5],
    [100, 1],
    [-20, 0],
    [180, 1],
  ])("places %s at %s", (value, expected) => {
    expect(getRatio(value, scale)).toBe(expected)
  })

  it("is 0 when the range is empty", () => {
    expect(getRatio(5, { min: 5, max: 5 })).toBe(0)
  })
})

describe("getSegmentColor", () => {
  it("falls back to a color by position and cycles", () => {
    expect(getSegmentColor(undefined, 0)).toBe(TextColor.primary)
    expect(getSegmentColor(undefined, 1)).toBe(TextColor.information)
    expect(getSegmentColor(undefined, PROGRESS_BAR_COLORS.length)).toBe(
      TextColor.primary
    )
  })

  it("keeps an explicit color", () => {
    expect(getSegmentColor("error", 3)).toBe("error")
  })
})
