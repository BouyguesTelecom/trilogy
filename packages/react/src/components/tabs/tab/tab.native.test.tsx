import { fireEvent, render, screen } from "@testing-library/react-native"
import { processColor, Text } from "react-native"

import { theme } from "../../../constants/theme"
import { TextColor } from "../../text/text.types"
import { TabList } from "../list/tabList.native"
import { Tabs } from "../tabs.native"
import { Tab } from "./tab.native"

const hidden = { includeHiddenElements: true }
const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

const renderTab = (
  props: React.ComponentProps<typeof Tab> = {},
  color?: TextColor | `${TextColor}`,
  children: React.ReactNode = "One"
) =>
  render(
    <Tabs>
      <TabList color={color}>
        <Tab testId="tab" {...props}>
          {children}
        </Tab>
        <Tab testId="other">Two</Tab>
      </TabList>
    </Tabs>
  )

describe("Tab native", () => {
  it("renders a tab named by its label", async () => {
    await renderTab()
    expect(screen.getByRole("tab", { name: "One" })).toBeTruthy()
  })

  it("keeps its children, an icon and a badge, as they are", async () => {
    await renderTab({}, undefined, [
      <Text key="badge" testID="badge">
        New
      </Text>,
      <Text key="icon" testID="icon">
        i
      </Text>,
      "One",
    ])
    expect(screen.getByTestId("badge")).toBeTruthy()
    expect(screen.getByTestId("icon")).toBeTruthy()
    expect(screen.getByRole("tab", { name: "One" })).toBeTruthy()
  })

  it("uses accessibilityLabel as name", async () => {
    await renderTab({ accessibilityLabel: "Home" }, undefined, <Text>i</Text>)
    expect(screen.getByRole("tab", { name: "Home" })).toBeTruthy()
  })

  it("selects its own value on press", async () => {
    const onValueChange = jest.fn()
    await render(
      <Tabs onValueChange={onValueChange}>
        <TabList>
          <Tab value="a">A</Tab>
          <Tab value="b">B</Tab>
        </TabList>
      </Tabs>
    )
    await fireEvent.press(screen.getByRole("tab", { name: "B" }))
    expect(onValueChange).toHaveBeenCalledWith("b", expect.anything())
  })

  describe("style", () => {
    it("uses the primary color by default", async () => {
      await renderTab()
      expect(flatten(screen.getAllByText("One", hidden)[1])).toMatchObject({
        color: theme.colors.light.colorPrimary,
      })
    })

    it.each([
      [TextColor.primary, theme.colors.light.colorPrimary],
      [TextColor.secondary, theme.colors.light.colorSecondary],
      [TextColor.information, theme.colors.light.colorInformation],
      [TextColor.accent, theme.colors.light.colorAccent],
      [TextColor.success, theme.colors.light.colorSuccess],
      [TextColor.warning, theme.colors.light.colorWarning],
      [TextColor.error, theme.colors.light.colorError],
      [TextColor.brand, theme.colors.light.colorBrand],
      [TextColor.inverse, theme.colors.light.colorInverse],
    ])("colors the tab with %s", async (color, expected) => {
      await renderTab({}, color)
      const text = flatten(screen.getAllByText("One", hidden)[1])
      expect(processColor(text.color as string)).toBe(processColor(expected))
    })

    it("makes the selected label bold and the other regular", async () => {
      await renderTab()
      expect(flatten(screen.getAllByText("One", hidden)[1])).toMatchObject({
        fontWeight: String(theme.fonts.fontWeightBold),
      })
      expect(flatten(screen.getAllByText("Two", hidden)[1])).not.toHaveProperty(
        "fontWeight",
        String(theme.fonts.fontWeightBold)
      )
    })

    it("dims a disabled label", async () => {
      await renderTab({ disabled: true })
      expect(flatten(screen.getAllByText("One", hidden)[1])).toMatchObject({
        color: theme.colors.light.colorDisabled,
      })
    })
  })
})
