import { createRef, type ComponentRef } from "react"
import { render, screen } from "@testing-library/react-native"
import { Text } from "react-native"

import { theme } from "../../../constants/theme"
import { TrilogyContextProvider } from "../../../contexts/trilogyContext.native"
import { ModalTitle } from "./modalTitle.native"
import { ModalTitleMarkup } from "./modalTitle.types"

describe("ModalTitle native", () => {
  it("uses Title typography and exposes a header", async () => {
    const ref = createRef<ComponentRef<typeof Text>>()
    await render(
      <ModalTitle
        ref={ref}
        id="heading"
        testId="title"
        style={{ opacity: 0.5 }}
      >
        Hello
      </ModalTitle>
    )
    const title = screen.getByRole("header", { name: "Hello" })
    expect(title).toHaveStyle({
      fontSize: theme.fonts.fontSizeXxl,
      color: theme.colors.light.colorPrimary,
      opacity: 0.5,
    })
    expect(title.props.id).toBe("heading")
    expect(ref.current).toBeTruthy()
  })

  it.each(Object.values(ModalTitleMarkup))(
    "retains header semantics for markup %s",
    async (markup) => {
      await render(<ModalTitle markup={markup}>Hello</ModalTitle>)
      expect(screen.getByRole("header", { name: "Hello" })).toBeTruthy()
    }
  )

  it("uses the dark theme and accepts markup literals", async () => {
    await render(
      <TrilogyContextProvider mode="dark">
        <ModalTitle markup="h3">Hello</ModalTitle>
      </TrilogyContextProvider>
    )
    expect(screen.getByRole("header", { name: "Hello" })).toHaveStyle({
      color: theme.colors.dark.colorPrimary,
    })
  })
})
