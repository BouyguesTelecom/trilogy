import { render, screen } from "@testing-library/react-native"
import { Text } from "react-native"

import { theme } from "../../constants/theme"
import { TrilogyContextProvider } from "../../contexts/trilogyContext.native"
import { Alert } from "./alert.native"
import { AlertStatus } from "./alert.types"

describe("Alert native", () => {
  it.each([
    [
      AlertStatus.information,
      theme.colors.light.backgroundInformationSubtle,
      theme.colors.light.borderInformation,
    ],
    [
      AlertStatus.success,
      theme.colors.light.backgroundSuccessSubtle,
      theme.colors.light.borderSuccess,
    ],
    [
      AlertStatus.warning,
      theme.colors.light.backgroundWarningSubtle,
      theme.colors.light.borderWarning,
    ],
    [
      AlertStatus.error,
      theme.colors.light.backgroundErrorSubtle,
      theme.colors.light.borderError,
    ],
  ])("applies %s styles", async (status, backgroundColor, borderColor) => {
    await render(<Alert status={status} testId="alert" description="Message" />)
    expect(screen.getByTestId("alert")).toHaveStyle({
      backgroundColor,
      borderColor,
    })
    expect(screen.getByText("Message")).toHaveStyle({
      color: theme.colors.light.colorPrimary,
    })
  })

  it("renders content and uses the dark theme by default status", async () => {
    await render(
      <TrilogyContextProvider mode="dark">
        <Alert
          testId="alert"
          title="Titre"
          description="Description"
          icon={<Text>Icon</Text>}
        />
      </TrilogyContextProvider>
    )
    expect(screen.getByTestId("alert").props.accessibilityRole).toBe("alert")
    expect(screen.getByTestId("alert")).toHaveStyle({
      backgroundColor: theme.colors.dark.backgroundInformationSubtle,
    })
    expect(screen.getByText("Titre")).toBeTruthy()
    expect(screen.getByText("Description")).toBeTruthy()
    expect(screen.getByText("Icon")).toBeTruthy()
    expect(screen.getByRole("header")).toHaveTextContent("Titre")
    expect(screen.getByText("Titre")).toHaveStyle({
      fontFamily: theme.fonts.fontFamilySecondary,
      fontSize: theme.fonts.fontSizeBase,
      color: theme.colors.dark.colorPrimary,
    })
    expect(screen.getByText("Description")).toHaveStyle({
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeSm,
      color: theme.colors.dark.colorPrimary,
    })
  })

  it("renders a text icon", async () => {
    await render(<Alert icon="!" description="Attention" />)
    expect(screen.getByText("!")).toBeTruthy()
  })

  it("accepts Web markup props without changing Native content", async () => {
    await render(
      <Alert
        testId="alert"
        title="Titre"
        description="Description"
        markupTitle="h2"
        markupDescription="h3"
      />
    )
    expect(screen.getByTestId("alert").props.accessibilityRole).toBe("alert")
    expect(screen.getByText("Titre")).toBeTruthy()
    expect(screen.getByText("Description")).toBeTruthy()
  })

  it("applies a caller-provided native style after component styles", async () => {
    await render(
      <Alert testId="alert" style={{ opacity: 0.5 }} description="Message" />
    )
    expect(screen.getByTestId("alert")).toHaveStyle({ opacity: 0.5 })
  })
})
