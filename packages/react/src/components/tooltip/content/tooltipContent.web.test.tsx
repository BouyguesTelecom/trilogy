import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Tooltip } from "../tooltip.web"
import { TooltipContent } from "./tooltipContent.web"

const renderContent = (background?: string) =>
  render(
    <Tooltip defaultOpen>
      <TooltipContent
        testId="content"
        background={background as "secondary" | undefined}
      >
        Lorem
      </TooltipContent>
    </Tooltip>
  )

it("renders nothing while closed", () => {
  render(
    <Tooltip>
      <TooltipContent testId="content">Lorem</TooltipContent>
    </Tooltip>
  )
  expect(screen.queryByTestId("content")).toBeNull()
})

it("uses the secondary background with an inverse text by default", () => {
  renderContent()
  expect(screen.getByRole("tooltip")).toHaveClass(
    "bg-secondary",
    "text-inverse"
  )
})

it.each([
  ["primary-subtle", "bg-primary-subtle", "text-primary"],
  ["success", "bg-success", "text-inverse"],
  ["background", "bg", "text-primary"],
] as const)(
  "maps the %s background and a readable text color",
  (background, backgroundClass, textClass) => {
    renderContent(background)
    expect(screen.getByRole("tooltip")).toHaveClass(backgroundClass, textClass)
  }
)
