import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ModalBody } from "./body/modalBody.web"
import { ModalClose } from "./close/modalClose.web"
import { ModalContent } from "./content/modalContent.web"
import { Modal } from "./modal.web"
import { ModalTrigger } from "./trigger/modalTrigger.web"

describe("Modal", () => {
  it("opens as an overlay dialog and closes through its close action", () => {
    const change = vi.fn()
    const close = vi.fn()
    render(
      <Modal onChange={change} onClose={close}>
        <ModalTrigger>Open</ModalTrigger>
        <ModalContent>
          <ModalBody>Modal content</ModalBody>
          <ModalClose />
        </ModalContent>
      </Modal>
    )
    const trigger = screen.getByRole("button", { name: "Open" })
    fireEvent.click(trigger)
    expect(screen.getByRole("dialog")).toHaveAttribute("aria-modal", "true")
    expect(screen.getByRole("dialog")).toHaveTextContent("Modal content")
    expect(close).not.toHaveBeenCalled()
    expect(document.querySelector(".modal-overlay")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Close" }))
    expect(change.mock.calls).toEqual([
      [true, expect.anything()],
      [false, expect.anything()],
    ])
    expect(close).toHaveBeenCalledOnce()
    expect(close).toHaveBeenCalledWith(change.mock.calls[1][1])
  })

  it("blocks only backdrop dismissal and can be updated while open", () => {
    const change = vi.fn()
    const close = vi.fn()
    const contents = (
      <ModalContent>
        <ModalClose />
      </ModalContent>
    )
    const { rerender } = render(
      <Modal defaultOpen unClosable onChange={change} onClose={close}>
        {contents}
      </Modal>
    )
    const backdrop =
      document.querySelector<HTMLButtonElement>(".modal-backdrop")!
    expect(backdrop).toBeDisabled()
    expect(backdrop).toHaveAttribute("aria-hidden", "true")
    fireEvent.click(backdrop)
    expect(screen.getByRole("dialog")).toBeInTheDocument()
    expect(change).not.toHaveBeenCalled()
    expect(close).not.toHaveBeenCalled()
    rerender(
      <Modal defaultOpen onChange={change} onClose={close}>
        {contents}
      </Modal>
    )
    expect(backdrop).not.toBeDisabled()
    fireEvent.click(backdrop)
    expect(change).toHaveBeenCalledWith(false, expect.anything())
    expect(close).toHaveBeenCalledWith(change.mock.calls[0][1])
  })

  it.each(["button", "escape"])(
    "allows %s dismissal when the backdrop is blocked",
    (method) => {
      const close = vi.fn()
      render(
        <Modal defaultOpen unClosable onClose={close}>
          <ModalTrigger>Open</ModalTrigger>
          <ModalContent>
            <ModalClose />
          </ModalContent>
        </Modal>
      )
      const dialog = screen.getByRole("dialog")
      if (method === "button")
        fireEvent.click(screen.getByRole("button", { name: "Close" }))
      else fireEvent.keyDown(dialog, { key: "Escape" })
      expect(close).toHaveBeenCalledOnce()
      expect(close).toHaveBeenCalledWith(expect.anything())
      expect(screen.queryByRole("dialog")).toBeNull()
      expect(screen.getByRole("button", { name: "Open" })).toHaveFocus()
    }
  )

  it("reports requests in controlled mode but not external prop changes", () => {
    const onChange = vi.fn()
    const onClose = vi.fn()
    const children = (
      <ModalContent>
        <ModalClose />
      </ModalContent>
    )
    const { rerender } = render(
      <Modal open onChange={onChange} onClose={onClose}>
        {children}
      </Modal>
    )
    fireEvent.click(screen.getByRole("button", { name: "Close" }))
    expect(screen.getByRole("dialog")).toBeInTheDocument()
    expect(onClose).toHaveBeenCalledWith(onChange.mock.calls[0][1])
    rerender(
      <Modal open={false} onChange={onChange} onClose={onClose}>
        {children}
      </Modal>
    )
    expect(onClose).toHaveBeenCalledOnce()
  })

  it("forwards the close event synchronously so propagation can be stopped", () => {
    const parent = vi.fn()
    render(
      <div onClick={parent}>
        <Modal defaultOpen onClose={(event) => event?.stopPropagation()}>
          <ModalContent>
            <ModalClose />
          </ModalContent>
        </Modal>
      </div>
    )
    fireEvent.click(screen.getByRole("button", { name: "Close" }))
    expect(parent).not.toHaveBeenCalled()
  })
})
