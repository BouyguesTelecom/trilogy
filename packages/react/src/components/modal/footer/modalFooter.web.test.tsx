import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { ModalFooter } from "./modalFooter.web"

it("renders its children and class on Web", () => {
  render(<ModalFooter testId="footer">Action</ModalFooter>)
  expect(screen.getByTestId("footer")).toHaveClass("modal-footer")
  expect(screen.getByTestId("footer")).toHaveTextContent("Action")
})
