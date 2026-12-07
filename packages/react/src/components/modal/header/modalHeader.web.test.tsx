import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { ModalClose } from "../close/modalClose.web"
import { Modal } from "../modal.web"
import { ModalTitle } from "../title/modalTitle.web"
import { ModalHeader } from "./modalHeader.web"

it("renders its children and class on Web", () => {
  render(<ModalHeader testId="header">Title</ModalHeader>)
  expect(screen.getByTestId("header")).toHaveClass("modal-header")
  expect(screen.getByTestId("header")).toHaveTextContent("Title")
})

it("preserves a long heading and an accessible close action", () => {
  const title =
    "Un titre très long ".repeat(12) +
    "unmotextrêmementlongsansespaces".repeat(4)
  render(
    <Modal defaultOpen>
      <ModalHeader>
        <ModalTitle>{title}</ModalTitle>
        <ModalClose />
      </ModalHeader>
    </Modal>
  )
  expect(screen.getByRole("heading", { name: title })).toHaveClass(
    "modal-title"
  )
  expect(screen.getByRole("button", { name: "Close" })).toBeVisible()
})
