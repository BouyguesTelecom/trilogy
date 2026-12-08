import { render, screen } from "@testing-library/react-native"
import { Text } from "react-native"

import { theme } from "../../constants/theme"
import { Control } from "./control.native"

describe("Control", () => {
  it("renders native control content", async () => {
    await render(
      <Control testId="control" focused status="error" disabled>
        <Text>Field</Text>
      </Control>
    )

    expect(screen.getByTestId("control")).toBeTruthy()
    expect(screen.getByTestId("control")).toHaveStyle({
      borderColor: theme.colors.light.colorDisabled,
    })
  })

  it.each([
    ["success", theme.colors.light.colorSuccess],
    ["warning", theme.colors.light.colorWarning],
    ["error", theme.colors.light.colorError],
  ] as const)(
    "uses the %s status color for the focused outline",
    async (status, color) => {
      await render(
        <Control testId="control" focused status={status}>
          <Text>Field</Text>
        </Control>
      )

      expect(screen.getByTestId("control")).toHaveStyle({
        borderColor: color,
        outlineWidth: theme.borderWidths.borderWidthMd,
        outlineColor: color,
      })
    }
  )
})
