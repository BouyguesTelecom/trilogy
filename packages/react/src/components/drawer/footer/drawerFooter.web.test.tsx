import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { DrawerFooter } from "./drawerFooter.web"

it("renders footer content and preserves consumer props", () => {
  render(
    <DrawerFooter testId="footer" className="custom" style={{ opacity: 0.5 }}>
      Close
    </DrawerFooter>
  )
  expect(screen.getByTestId("footer")).toHaveClass("drawer-footer", "custom")
  expect(screen.getByTestId("footer")).toHaveStyle({ opacity: "0.5" })
  expect(screen.getByText("Close")).toBeInTheDocument()
})
