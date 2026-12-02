import { describe, expect, it } from "vitest"

import { getPaginationPages } from "./paginationPages"

describe("getPaginationPages", () => {
  it("returns nothing without pages", () => {
    expect(getPaginationPages(1, 0)).toEqual([])
  })

  it("shows every page up to 5", () => {
    expect(getPaginationPages(1, 1)).toEqual([1])
    expect(getPaginationPages(3, 5)).toEqual([1, 2, 3, 4, 5])
  })

  it("shows the first pages and a trailing ellipsis near the start", () => {
    expect(getPaginationPages(1, 20)).toEqual([1, 2, 3, 4, "ellipsis-end"])
    expect(getPaginationPages(3, 20)).toEqual([1, 2, 3, 4, "ellipsis-end"])
  })

  it("shows the pages around the current one in the middle", () => {
    expect(getPaginationPages(10, 20)).toEqual([
      "ellipsis-start",
      9,
      10,
      11,
      "ellipsis-end",
    ])
    expect(getPaginationPages(4, 20)).toEqual([
      "ellipsis-start",
      3,
      4,
      5,
      "ellipsis-end",
    ])
  })

  it("keeps the last page visible with showLast", () => {
    expect(getPaginationPages(1, 20, { showLast: true })).toEqual([
      1,
      2,
      3,
      4,
      "ellipsis-end",
      20,
    ])
    expect(getPaginationPages(10, 20, { showLast: true })).toEqual([
      "ellipsis-start",
      9,
      10,
      11,
      "ellipsis-end",
      20,
    ])
    expect(getPaginationPages(20, 20, { showLast: true })).toEqual([
      "ellipsis-start",
      17,
      18,
      19,
      20,
    ])
  })

  it("keeps the first page visible with showFirst", () => {
    expect(getPaginationPages(10, 20, { showFirst: true })).toEqual([
      1,
      "ellipsis-start",
      9,
      10,
      11,
      "ellipsis-end",
    ])
    expect(getPaginationPages(20, 20, { showFirst: true })).toEqual([
      1,
      "ellipsis-start",
      17,
      18,
      19,
      20,
    ])
    expect(getPaginationPages(1, 20, { showFirst: true })).toEqual([
      1,
      2,
      3,
      4,
      "ellipsis-end",
    ])
  })

  it("shows a single hidden page instead of an ellipsis", () => {
    expect(
      getPaginationPages(4, 20, { showFirst: true, showLast: true })
    ).toEqual([1, 2, 3, 4, 5, "ellipsis-end", 20])
    expect(
      getPaginationPages(17, 20, { showFirst: true, showLast: true })
    ).toEqual([1, "ellipsis-start", 16, 17, 18, 19, 20])
    expect(getPaginationPages(1, 6, { showLast: true })).toEqual([
      1, 2, 3, 4, 5, 6,
    ])
  })

  it("shows the last pages and a leading ellipsis near the end", () => {
    expect(getPaginationPages(18, 20)).toEqual([
      "ellipsis-start",
      17,
      18,
      19,
      20,
    ])
    expect(getPaginationPages(20, 20)).toEqual([
      "ellipsis-start",
      17,
      18,
      19,
      20,
    ])
  })
})
