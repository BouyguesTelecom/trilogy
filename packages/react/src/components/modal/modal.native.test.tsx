import { act, fireEvent, screen } from "@testing-library/react-native"
import { BackHandler, Text } from "react-native"

import { renderOverlayNative as render } from "../../../tests/renderOverlayNative"
import { ModalBody } from "./body/modalBody.native"
import { ModalClose } from "./close/modalClose.native"
import { ModalContent } from "./content/modalContent.native"
import { Modal } from "./modal.native"
import { ModalTrigger } from "./trigger/modalTrigger.native"

it("opens and closes from the native trigger and close action", async () => {
  const change = jest.fn()
  const close = jest.fn()
  await render(
    <Modal onChange={change} onClose={close}>
      <ModalTrigger>Open modal</ModalTrigger>
      <ModalContent>
        <ModalBody>
          <Text>Modal content</Text>
        </ModalBody>
        <ModalClose />
      </ModalContent>
    </Modal>
  )
  await fireEvent.press(screen.getByRole("button", { name: "Open modal" }))
  expect(screen.getByText("Modal content")).toBeTruthy()
  expect(close).not.toHaveBeenCalled()
  await fireEvent.press(screen.getByRole("button", { name: "Close" }))
  expect(change.mock.calls).toEqual([
    [true, expect.anything()],
    [false, expect.anything()],
  ])
  expect(close).toHaveBeenCalledWith(change.mock.calls[1][1])
})

it("closes from Android back and unsubscribes", async () => {
  const remove = jest.fn()
  const subscription = jest
    .spyOn(BackHandler, "addEventListener")
    .mockReturnValue({ remove })
  const change = jest.fn()
  const close = jest.fn()
  await render(
    <Modal defaultOpen unClosable onChange={change} onClose={close}>
      <ModalTrigger>Open</ModalTrigger>
      <ModalContent>
        <ModalBody>
          <Text>Content</Text>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
  const handler = subscription.mock.calls[0]?.[1] as () => boolean
  await act(async () => {
    expect(handler()).toBe(true)
  })
  expect(change).toHaveBeenCalledWith(false, undefined)
  expect(close).toHaveBeenCalledWith(undefined)
  expect(remove).toHaveBeenCalled()
  subscription.mockRestore()
})

it("blocks backdrop presses but allows the close action", async () => {
  const onChange = jest.fn()
  const onClose = jest.fn()
  await render(
    <Modal defaultOpen unClosable onChange={onChange} onClose={onClose}>
      <ModalContent>
        <ModalClose />
      </ModalContent>
    </Modal>
  )
  const backdrop = screen.getByLabelText("Close modal", {
    includeHiddenElements: true,
  })
  expect(backdrop.props.accessible).toBe(false)
  await fireEvent.press(backdrop)
  expect(onClose).not.toHaveBeenCalled()
  expect(onChange).not.toHaveBeenCalled()
  await fireEvent.press(screen.getByRole("button", { name: "Close" }))
  expect(onClose).toHaveBeenCalledWith(onChange.mock.calls[0][1])
})

it("reports controlled close requests but not external state changes", async () => {
  const onChange = jest.fn()
  const onClose = jest.fn()
  const children = (
    <ModalContent>
      <ModalClose />
    </ModalContent>
  )
  const { rerender } = await render(
    <Modal open onChange={onChange} onClose={onClose}>
      {children}
    </Modal>
  )
  await fireEvent.press(screen.getByRole("button", { name: "Close" }))
  expect(screen.getByRole("button", { name: "Close" })).toBeTruthy()
  expect(onClose).toHaveBeenCalledWith(onChange.mock.calls[0][1])
  await rerender(
    <Modal open={false} onChange={onChange} onClose={onClose}>
      {children}
    </Modal>
  )
  expect(onClose).toHaveBeenCalledTimes(1)
})

it("updates backdrop dismissal and uses the latest close handler", async () => {
  const first = jest.fn()
  const latest = jest.fn()
  const children = (
    <ModalContent>
      <ModalClose />
    </ModalContent>
  )
  const { rerender } = await render(
    <Modal defaultOpen unClosable onClose={first}>
      {children}
    </Modal>
  )
  await rerender(
    <Modal defaultOpen onClose={latest}>
      {children}
    </Modal>
  )
  const backdrop = screen.getByRole("button", {
    name: "Close modal",
    includeHiddenElements: true,
  })
  expect(backdrop.props.accessible).toBe(true)
  await fireEvent.press(backdrop)
  expect(latest).toHaveBeenCalledWith(expect.anything())
  expect(first).not.toHaveBeenCalled()
})

it("allows a native modal system close request when the backdrop is locked", async () => {
  const onClose = jest.fn()
  const { container } = await render(
    <Modal defaultOpen unClosable onClose={onClose}>
      <ModalContent testId="dialog">
        <ModalClose />
      </ModalContent>
    </Modal>
  )
  expect(screen.getByTestId("dialog").props.role).toBe("dialog")
  expect(screen.getByTestId("dialog").props.accessibilityRole).toBeUndefined()
  expect(screen.getByTestId("dialog").props.accessibilityViewIsModal).toBe(true)
  const nativeModal = container.queryAll(
    (node) => typeof node.props.onRequestClose === "function"
  )[0]
  expect(nativeModal).toBeTruthy()
  await fireEvent(nativeModal, "requestClose")
  expect(onClose).toHaveBeenCalledWith(undefined)
})
