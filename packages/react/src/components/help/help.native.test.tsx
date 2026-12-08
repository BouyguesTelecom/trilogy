import { render, screen } from "@testing-library/react-native"

import { theme } from "../../constants/theme"
import { TrilogyContextProvider } from "../../contexts/trilogyContext"
import { Help } from "./help.native"
import { HelpStatus } from "./help.types"

describe("Help native", () => {
  it("renders small primary text by default", async () => {
    await render(<Help testId="help">Use your work address.</Help>)
    const help = screen.getByTestId("help")
    expect(help).toHaveTextContent("Use your work address.")
    expect(help).toHaveStyle({
      fontSize: theme.fonts.fontSizeSm,
      color: theme.colors.light.colorPrimary,
    })
  })

  it.each([
    [HelpStatus.success, theme.colors.light.colorSuccess],
    [HelpStatus.warning, theme.colors.light.colorWarning],
    [HelpStatus.error, theme.colors.light.colorError],
  ])("uses the %s status color", async (status, color) => {
    await render(
      <Help testId="help" status={status}>
        Validation message
      </Help>
    )
    expect(screen.getByTestId("help")).toHaveStyle({ color })
  })

  it("uses the active theme's disabled text color and lets style override it", async () => {
    await render(
      <TrilogyContextProvider mode="dark">
        <Help
          testId="help"
          status={HelpStatus.error}
          disabled
          style={{ opacity: 0.5 }}
        >
          Disabled message
        </Help>
      </TrilogyContextProvider>
    )
    expect(screen.getByTestId("help")).toHaveStyle({
      color: theme.colors.dark.colorDisabled,
      opacity: 0.5,
    })
  })
})
