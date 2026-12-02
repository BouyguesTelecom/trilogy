import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { PopoverPortalProvider } from "./popoverPortalProvider.web"

it("is a no-op that renders its children", () => {
  const { container } = render(
    <PopoverPortalProvider testId="root">
      <p>App</p>
    </PopoverPortalProvider>
  )
  expect(screen.getByText("App")).toBeInTheDocument()
  expect(container.firstElementChild?.tagName).toBe("P")
})
