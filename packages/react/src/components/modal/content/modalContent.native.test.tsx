import { fireEvent, render, screen } from "@testing-library/react-native"

import { theme } from "../../../constants/theme"
import { TrilogyContextProvider } from "../../../contexts/trilogyContext"
import { Modal } from "../modal.native"
import { ModalContent } from "./modalContent.native"

it.each(["light", "dark"] as const)(
  "uses the Figma overlay in %s mode and forwards backdrop presses",
  async (mode) => {
    const onChange = jest.fn()
    await render(
      <TrilogyContextProvider mode={mode}>
        <Modal defaultOpen onChange={onChange}>
          <ModalContent testId="content" />
        </Modal>
      </TrilogyContextProvider>
    )
    const backdrop = screen.getByRole("button", {
      name: "Close modal",
      includeHiddenElements: true,
    })
    expect(backdrop).toHaveStyle({
      backgroundColor: theme.colors[mode].backgroundOverlay,
    })
    await fireEvent.press(backdrop)
    expect(onChange).toHaveBeenCalledWith(false, expect.anything())
  }
)

it("uses the selected named theme overlay", async () => {
  await render(
    <TrilogyContextProvider theme="default">
      <Modal defaultOpen>
        <ModalContent />
      </Modal>
    </TrilogyContextProvider>
  )
  expect(
    screen.getByRole("button", {
      name: "Close modal",
      includeHiddenElements: true,
    })
  ).toHaveStyle({ backgroundColor: theme.colors.light.backgroundOverlay })
})
