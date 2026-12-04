import { fireEvent, render, screen } from "@testing-library/react-native"

import { theme } from "../../../constants/theme"
import { Input } from "../input.native"
import { InputGroup } from "./inputGroup.native"

describe("InputGroup native", () => {
  it("reflects input focus, validation and disabled state", async () => {
    const result = await render(
      <InputGroup testId="group">
        <Input testId="input" accessibilityLabel="Amount" status="error" />
      </InputGroup>
    )
    expect(screen.getByTestId("group")).toHaveStyle({
      borderColor: theme.colors.light.borderError,
    })
    await fireEvent(screen.getByTestId("input"), "focus", { nativeEvent: {} })
    expect(screen.getByTestId("group")).toHaveStyle({
      outlineWidth: theme.borderWidths.borderWidthMd,
      borderWidth: theme.borderWidths.borderWidthSm,
    })
    await result.rerender(
      <InputGroup testId="group">
        <Input testId="input" accessibilityLabel="Amount" disabled />
      </InputGroup>
    )
    expect(screen.getByTestId("group")).toHaveStyle({
      borderColor: theme.colors.light.borderDisabled,
    })
  })
})
