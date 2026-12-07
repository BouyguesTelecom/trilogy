import { fireEvent, render, screen } from "@testing-library/react-native"
import { Text } from "react-native"

import { theme } from "../../../constants/theme"
import { ModalClose } from "../close/modalClose.native"
import { Modal } from "../modal.native"
import { ModalTitle } from "../title/modalTitle.native"
import { ModalHeader } from "./modalHeader.native"

it("lays out the heading and close action with themed spacing", async () => {
  await render(
    <ModalHeader testId="header" style={{ opacity: 0.5 }}>
      <Text>Title</Text>
      <Text>Close</Text>
    </ModalHeader>
  )
  expect(screen.getByTestId("header")).toHaveStyle({
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: theme.spacings.spacingMd,
    padding: theme.spacings.spacingMd,
    opacity: 0.5,
  })
})

it("keeps the long title shrinkable and the close target non-shrinking and operable", async () => {
  const onChange = jest.fn()
  const title =
    "Un titre très long ".repeat(12) +
    "unmotextrêmementlongsansespaces".repeat(4)
  await render(
    <Modal defaultOpen onChange={onChange}>
      <ModalHeader>
        <ModalTitle>{title}</ModalTitle>
        <ModalClose />
      </ModalHeader>
    </Modal>
  )
  expect(screen.getByRole("header", { name: title })).toHaveStyle({
    flexShrink: 1,
  })
  const close = screen.getByRole("button", { name: "Close" })
  expect(close).toHaveStyle({ flexShrink: 0, minWidth: theme.sizes.sizeMd })
  await fireEvent.press(close)
  expect(onChange).toHaveBeenCalledWith(false, expect.anything())
})
