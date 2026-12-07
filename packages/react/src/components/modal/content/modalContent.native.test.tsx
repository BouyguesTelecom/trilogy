import { fireEvent, render, screen } from "@testing-library/react-native"

import { theme } from "../../../constants/theme"
import { TrilogyContextProvider } from "../../../contexts/trilogyContext.native"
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

it("honors a custom theme overlay", async () => {
  const customTheme = {
    ...theme,
    colors: {
      ...theme.colors,
      light: { ...theme.colors.light, backgroundOverlay: "rgba(1, 2, 3, 0.4)" },
    },
  }
  await render(
    <TrilogyContextProvider theme={customTheme}>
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
  ).toHaveStyle({ backgroundColor: "rgba(1, 2, 3, 0.4)" })
})
