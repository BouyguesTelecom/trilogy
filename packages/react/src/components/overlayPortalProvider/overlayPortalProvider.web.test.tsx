import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { OverlayPortalProvider } from "./overlayPortalProvider.web"

it("is a no-op that renders its children", () => {
  const { container } = render(
    <OverlayPortalProvider testId="root">
      <p>App</p>
    </OverlayPortalProvider>
  )
  expect(screen.getByText("App")).toBeInTheDocument()
  expect(container.firstElementChild?.tagName).toBe("P")
})
