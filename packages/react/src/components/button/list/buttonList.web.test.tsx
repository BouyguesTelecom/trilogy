import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  ButtonListAlignItems,
  ButtonListJustifyContent,
  ButtonListOrientation,
} from "./buttonList.types"
import { ButtonList } from "./buttonList.web"

describe("ButtonList web", () => {
  it("renders default helpers and ordered children", () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <ButtonList testId="list" id="id" ref={ref}>
        <button>Un</button>
        <button>Deux</button>
      </ButtonList>
    )
    const list = screen.getByTestId("list")
    expect(list).toHaveClass(
      "button-list",
      "align-items-center",
      "flex-direction-column",
      "justify-content-center"
    )
    expect(list).toHaveTextContent("UnDeux")
    expect(list).toHaveAttribute("id", "id")
    expect(ref.current).toBe(list)
  })
  it.each(Object.values(ButtonListAlignItems))(
    "maps alignment %s",
    (alignItems) => {
      render(<ButtonList testId="list" alignItems={alignItems} />)
      expect(screen.getByTestId("list")).toHaveClass(
        `align-items-${alignItems}`
      )
    }
  )
  it.each(Object.values(ButtonListJustifyContent))(
    "maps justification %s",
    (justifyContent) => {
      render(<ButtonList testId="list" justifyContent={justifyContent} />)
      expect(screen.getByTestId("list")).toHaveClass(
        `justify-content-${justifyContent}`
      )
    }
  )
  it.each([
    [ButtonListOrientation.horizontal, "row"],
    [ButtonListOrientation.vertical, "column"],
  ] as const)("maps orientation %s", (orientation, flexDirection) => {
    render(<ButtonList testId="list" orientation={orientation} wrap="wrap" />)
    expect(screen.getByTestId("list")).toHaveClass(
      `flex-direction-${flexDirection}`,
      "flex-wrap-wrap"
    )
  })

  it("accepts enum values as JSX string literals", () => {
    render(
      <ButtonList
        testId="literal-list"
        alignItems="flex-end"
        justifyContent="space-between"
        orientation="horizontal"
        wrap="wrap"
      />
    )
    expect(screen.getByTestId("literal-list")).toHaveClass(
      "align-items-flex-end",
      "justify-content-space-between",
      "flex-direction-row",
      "flex-wrap-wrap"
    )
  })

  it("forwards a custom inline style", () => {
    render(<ButtonList testId="list" style={{ opacity: 0.5 }} />)
    expect(screen.getByTestId("list")).toHaveStyle({ opacity: "0.5" })
  })
})
