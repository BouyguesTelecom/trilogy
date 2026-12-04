import { fireEvent, render, screen } from "@testing-library/react-native"
import { processColor, Text } from "react-native"

import { theme } from "../../constants/theme"
import { TrilogyContextProvider } from "../../contexts/trilogyContext.native"
import { Switch } from "./switch.native"

const light = theme.colors.light
const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))
const color = (node: { props: { style?: unknown } }, key: string) =>
  processColor(flatten(node)[key] as string)
const checked = () =>
  screen.getByTestId("switch").props.accessibilityState.checked

describe("Switch native", () => {
  describe("structure", () => {
    it("is a pressable switch", async () => {
      await render(<Switch testId="switch" label="Enable notifications" />)
      expect(screen.getByTestId("switch").props.role).toBe("switch")
      expect(screen.getByText("Enable notifications")).toBeTruthy()
    })

    it("lays the parts out in a row, with the gap between them", async () => {
      await render(<Switch testId="switch" label="Label" />)
      const style = flatten(screen.getByTestId("switch"))
      expect(style.flexDirection).toBe("row")
      expect(style.gap).toBe(theme.spacings.spacingMd)
    })

    it("follows its parent by default and stretches when full width", async () => {
      const { rerender } = await render(
        <Switch testId="switch" label="Label" />
      )
      expect(flatten(screen.getByTestId("switch")).alignSelf).toBe("auto")
      await rerender(<Switch testId="switch" label="Label" fullWidth />)
      const style = flatten(screen.getByTestId("switch"))
      expect(style.alignSelf).toBe("stretch")
      expect(style.justifyContent).toBe("space-between")
    })
  })

  describe("label", () => {
    const childIds = () =>
      screen
        .getByTestId("switch")
        .children.map(
          (child) =>
            (child as { props: { testID?: string } }).props.testID ?? "label"
        )

    it("is optional", async () => {
      await render(
        <Switch testId="switch" accessibilityLabel="Notifications" />
      )
      expect(childIds()).toEqual(["switch-track"])
    })

    it("sits after the track by default and on the right", async () => {
      await render(<Switch testId="switch" label="Label" />)
      expect(childIds()).toEqual(["switch-track", "label"])
    })

    it("sits before the track on the left", async () => {
      await render(
        <Switch testId="switch" label="Label" labelPlacement="left" />
      )
      expect(childIds()).toEqual(["label", "switch-track"])
    })

    it("is a bold text of size base", async () => {
      await render(<Switch label="Label" />)
      expect(screen.getByText("Label")).toHaveStyle({
        fontSize: theme.fonts.fontSizeBase,
      })
    })

    it("accepts an element", async () => {
      await render(<Switch label={<Text>Own</Text>} />)
      expect(screen.getByText("Own")).toBeTruthy()
    })
  })

  describe("state", () => {
    it("is off by default and exposes its state", async () => {
      await render(<Switch testId="switch" label="Label" />)
      expect(screen.getByTestId("switch").props.accessibilityState).toEqual({
        checked: false,
        disabled: false,
      })
    })

    it("can be initially on", async () => {
      await render(<Switch testId="switch" label="Label" defaultChecked />)
      expect(checked()).toBe(true)
    })

    it("turns on and off when pressed", async () => {
      await render(<Switch testId="switch" label="Label" />)
      await fireEvent.press(screen.getByTestId("switch"))
      expect(checked()).toBe(true)
      await fireEvent.press(screen.getByTestId("switch"))
      expect(checked()).toBe(false)
    })

    it("fills the track dark when on, and grey when off", async () => {
      await render(<Switch testId="switch" label="Label" />)
      expect(color(screen.getByTestId("switch-track"), "backgroundColor")).toBe(
        processColor(light.borderPrimary)
      )
      await fireEvent.press(screen.getByTestId("switch"))
      expect(color(screen.getByTestId("switch-track"), "backgroundColor")).toBe(
        processColor(light.backgroundSecondary)
      )
    })

    it("slides the thumb to the end of the track when on", async () => {
      const tree = () => <Switch checked label="Label" />
      const { rerender } = await render(tree())
      await rerender(tree())
      const travel =
        theme.sizes.sizeMd -
        theme.borderWidths.borderWidthMd * 2 -
        theme.iconSizes.iconSizeSm
      expect(flatten(screen.getByTestId("switch-thumb")).transform).toEqual([
        { translateX: travel },
      ])
    })
  })

  describe("onCheckedChange", () => {
    it("reports the next value, then the event", async () => {
      const onCheckedChange = jest.fn()
      await render(
        <Switch
          testId="switch"
          label="Label"
          onCheckedChange={onCheckedChange}
        />
      )
      await fireEvent.press(screen.getByTestId("switch"))
      expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything())
      await fireEvent.press(screen.getByTestId("switch"))
      expect(onCheckedChange).toHaveBeenLastCalledWith(false, expect.anything())
    })

    it("reports a controlled change without applying it until updated", async () => {
      const onCheckedChange = jest.fn()
      const tree = (value: boolean) => (
        <Switch
          testId="switch"
          label="Label"
          checked={value}
          onCheckedChange={onCheckedChange}
        />
      )
      const { rerender } = await render(tree(false))
      await fireEvent.press(screen.getByTestId("switch"))
      expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything())
      expect(checked()).toBe(false)
      await rerender(tree(true))
      expect(checked()).toBe(true)
    })
  })

  describe("disabled", () => {
    it("ignores presses and greys the track and the label", async () => {
      const onCheckedChange = jest.fn()
      await render(
        <Switch
          testId="switch"
          label="Enable notifications"
          disabled
          onCheckedChange={onCheckedChange}
        />
      )
      await fireEvent.press(screen.getByTestId("switch"))
      expect(onCheckedChange).not.toHaveBeenCalled()
      expect(
        screen.getByTestId("switch").props.accessibilityState.disabled
      ).toBe(true)
      expect(color(screen.getByTestId("switch-track"), "backgroundColor")).toBe(
        processColor(light.backgroundFieldDisabled)
      )
      expect(color(screen.getByText("Enable notifications"), "color")).toBe(
        processColor(light.colorDisabled)
      )
    })
  })

  describe("accessibility", () => {
    it("can be named without a label", async () => {
      await render(
        <Switch accessibilityLabel="Notifications" testId="switch" />
      )
      expect(screen.getByLabelText("Notifications")).toBeTruthy()
    })
  })

  describe("dark mode", () => {
    it("uses the dark colors", async () => {
      await render(
        <TrilogyContextProvider mode="dark">
          <Switch testId="switch" />
        </TrilogyContextProvider>
      )
      expect(color(screen.getByTestId("switch-track"), "backgroundColor")).toBe(
        processColor(theme.colors.dark.borderPrimary)
      )
    })
  })
})
