import { fireEvent, render, screen } from "@testing-library/react-native"
import { StyleSheet } from "react-native"

import { theme } from "../../../constants/theme"
import { Modal } from "../modal.native"
import { ModalClose } from "./modalClose.native"

it("provides a themed close target and forwards its press", async () => {
  const onChange = jest.fn()
  await render(
    <Modal defaultOpen onChange={onChange}>
      <ModalClose testId="close" />
    </Modal>
  )
  const close = screen.getByRole("button", { name: "Close" })
  expect(StyleSheet.flatten(close.props.style)).toMatchObject({
    minWidth: theme.sizes.sizeMd,
    minHeight: theme.sizes.sizeMd,
    alignItems: "flex-end",
  })
  expect(screen.getByText("×")).toHaveStyle({
    fontSize: theme.fonts.fontSizeXxl,
  })
  await fireEvent.press(close)
  expect(onChange).toHaveBeenCalledWith(false, expect.anything())
})

it("uses visible text as the accessible name", async () => {
  await render(
    <Modal defaultOpen>
      <ModalClose>Fermer</ModalClose>
    </Modal>
  )
  expect(screen.getByRole("button", { name: "Fermer" })).toBeTruthy()
  expect(screen.getByText("Fermer")).toHaveStyle({
    fontSize: theme.fonts.fontSizeBase,
    color: theme.colors.light.colorPrimary,
  })
})
