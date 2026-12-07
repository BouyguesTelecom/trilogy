import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { DrawerBody } from "./drawerBody.web"

it("renders its content and forwards common props", () => {
  render(
    <DrawerBody
      id="body"
      testId="body"
      className="extra"
      style={{ opacity: 0.5 }}
    >
      Body
    </DrawerBody>
  )
  expect(screen.getByTestId("body")).toHaveClass("drawer-body", "extra")
  expect(screen.getByTestId("body")).toHaveAttribute("id", "body")
  expect(screen.getByTestId("body")).toHaveStyle({ opacity: "0.5" })
})
