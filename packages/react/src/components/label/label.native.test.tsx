import { render, screen } from "@testing-library/react-native"
import type { TextStyle } from "react-native"

import { theme } from "../../constants/theme"
import { TrilogyContextProvider } from "../../contexts/trilogyContext.native"
import { Label } from "./label.native"
import { LabelSize } from "./label.types"

describe("Label native", () => {
  it("renders a bold label of size base by default", async () => {
    await render(<Label testId="label">Name</Label>)
    expect(screen.getByTestId("label")).toHaveTextContent("Name")
    expect(screen.getByTestId("label")).toHaveStyle({
      fontSize: theme.fonts.fontSizeBase,
      color: theme.colors.light.colorPrimary,
      fontWeight: String(theme.fonts.fontWeightBold) as TextStyle["fontWeight"],
    })
  })

  it.each([
    [LabelSize.xs, theme.fonts.fontSizeXs],
    [LabelSize.sm, theme.fonts.fontSizeSm],
    [LabelSize.base, theme.fonts.fontSizeBase],
    [LabelSize.md, theme.fonts.fontSizeMd],
    [LabelSize.lg, theme.fonts.fontSizeLg],
    [LabelSize.xl, theme.fonts.fontSizeXl],
    [LabelSize.xxl, theme.fonts.fontSizeXxl],
    [LabelSize.xxxl, theme.fonts.fontSizeXxxl],
    [LabelSize.xxxxl, theme.fonts.fontSizeXxxxl],
  ])("applies size %s and stays bold", async (size, fontSize) => {
    await render(
      <Label size={size} testId="label">
        Name
      </Label>
    )
    expect(screen.getByTestId("label")).toHaveStyle({
      fontSize,
      fontWeight: String(theme.fonts.fontWeightBold) as TextStyle["fontWeight"],
    })
  })

  it("falls back to size base for an invalid size", async () => {
    await render(
      <Label size={99 as unknown as LabelSize} testId="label">
        Name
      </Label>
    )
    expect(screen.getByTestId("label")).toHaveStyle({
      fontSize: theme.fonts.fontSizeBase,
    })
  })

  it("uses the dark color in dark mode", async () => {
    await render(
      <TrilogyContextProvider mode="dark">
        <Label testId="label">Name</Label>
      </TrilogyContextProvider>
    )
    expect(screen.getByTestId("label")).toHaveStyle({
      color: theme.colors.dark.colorPrimary,
    })
  })

  it("applies a caller-provided style last", async () => {
    await render(
      <Label testId="label" style={{ fontSize: 40 }}>
        Name
      </Label>
    )
    expect(screen.getByTestId("label")).toHaveStyle({ fontSize: 40 })
  })

  it("keeps its accessible label", async () => {
    await render(<Label accessibilityLabel="Own">Name</Label>)
    expect(screen.getByLabelText("Own")).toBeTruthy()
  })
})
