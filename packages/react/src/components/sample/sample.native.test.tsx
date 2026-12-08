import { render, screen } from "@testing-library/react-native"

import { theme } from "../../constants/theme"
import { Sample } from "./sample.native"

describe("Sample native", () => {
  it("renders small primary text", async () => {
    await render(<Sample testId="sample">Example text</Sample>)
    const sample = screen.getByTestId("sample")
    expect(sample).toHaveTextContent("Example text")
    expect(sample).toHaveStyle({
      fontSize: theme.fonts.fontSizeSm,
      color: theme.colors.light.colorPrimary,
    })
  })

  it("forwards identifiers and caller style", async () => {
    await render(
      <Sample id="description" testId="sample" style={{ opacity: 0.5 }}>
        Example
      </Sample>
    )
    const sample = screen.getByTestId("sample")
    expect(sample.props.nativeID).toBe("description")
    expect(sample).toHaveStyle({ opacity: 0.5 })
  })
})
