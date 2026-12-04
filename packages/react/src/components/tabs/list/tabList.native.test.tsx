import type { ComponentProps } from "react"
import { fireEvent, render, screen } from "@testing-library/react-native"
import { ScrollView, Text } from "react-native"

import { Tab } from "../tab/tab.native"
import { Tabs } from "../tabs.native"
import { TabList } from "./tabList.native"
import { TabListAlign } from "./tabList.types"

const hidden = { includeHiddenElements: true }
const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))
const scroll = () => screen.getByTestId("tab-list-scroll")
const previous = () => screen.queryByTestId("tab-list-previous", hidden)
const next = () => screen.queryByTestId("tab-list-next", hidden)

const renderList = (props: Partial<ComponentProps<typeof TabList>> = {}) =>
  render(
    <Tabs>
      <TabList testId="list" {...props}>
        <Tab>One</Tab>
        <Tab>Two</Tab>
        <Tab>Three</Tab>
        <Tab>Four</Tab>
        <Tab>Five</Tab>
      </TabList>
    </Tabs>
  )

const layout = (testId: string, width: number) =>
  fireEvent(screen.getByTestId(testId, hidden), "layout", {
    nativeEvent: { layout: { width, height: 48, x: 0, y: 0 } },
  })

/** Gives the list 300px, the tabs 600px and a 240px viewport. */
const overflow = async () => {
  await layout("list", 300)
  await layout("tab-list-scroll", 240)
  await fireEvent(scroll(), "contentSizeChange", 600, 48)
}

describe("TabList native", () => {
  describe("layout", () => {
    it("centers the tabs by default", async () => {
      await renderList()
      expect(
        flatten({ props: { style: scroll().props.contentContainerStyle } })
      ).toMatchObject({
        justifyContent: "center",
      })
    })

    it.each([
      [TabListAlign.start, "flex-start"],
      [TabListAlign.center, "center"],
      [TabListAlign.end, "flex-end"],
    ])("aligns the tabs to the %s", async (align, justifyContent) => {
      await renderList({ align })
      expect(
        flatten({ props: { style: scroll().props.contentContainerStyle } })
      ).toMatchObject({ justifyContent })
    })

    it("lets the tabs fill the width", async () => {
      await renderList({ fullWidth: true })
      expect(flatten(screen.getAllByRole("tab")[0])).toMatchObject({
        flexGrow: 1,
      })
    })

    it("does not fill the width by default", async () => {
      await renderList()
      expect(flatten(screen.getAllByRole("tab")[0])).not.toHaveProperty(
        "flexGrow"
      )
    })
  })

  describe("arrows", () => {
    afterEach(() => jest.restoreAllMocks())

    it("are not shown when the tabs fit", async () => {
      await renderList()
      await layout("list", 300)
      await layout("tab-list-scroll", 300)
      await fireEvent(scroll(), "contentSizeChange", 300, 48)
      expect(previous()).toBeNull()
      expect(next()).toBeNull()
    })

    it("appear on both sides when the tabs do not fit", async () => {
      await renderList()
      await overflow()
      expect(previous()).toBeTruthy()
      expect(next()).toBeTruthy()
    })

    it("are hidden from assistive technologies", async () => {
      await renderList()
      await overflow()
      for (const arrow of [previous()!, next()!]) {
        expect(arrow.props.accessibilityElementsHidden).toBe(true)
        expect(arrow.props.importantForAccessibility).toBe(
          "no-hide-descendants"
        )
      }
    })

    it("dim the arrow of the edge that is reached", async () => {
      await renderList()
      await overflow()
      expect(flatten(previous()!)).toHaveProperty("opacity", 0.3)
      expect(flatten(next()!)).not.toHaveProperty("opacity")
      await fireEvent.scroll(scroll(), {
        nativeEvent: { contentOffset: { x: 360, y: 0 } },
      })
      expect(flatten(previous()!)).not.toHaveProperty("opacity")
      expect(flatten(next()!)).toHaveProperty("opacity", 0.3)
    })

    it("scroll the tabs by most of the visible width", async () => {
      await renderList()
      await overflow()
      const scrollTo = jest
        .spyOn(
          ScrollView.prototype as unknown as { scrollTo: () => void },
          "scrollTo"
        )
        .mockImplementation(() => {})
      await fireEvent.press(next()!)
      expect(scrollTo).toHaveBeenLastCalledWith({ x: 180, animated: true })
      await fireEvent.scroll(scroll(), {
        nativeEvent: { contentOffset: { x: 360, y: 0 } },
      })
      await fireEvent.press(previous()!)
      expect(scrollTo).toHaveBeenLastCalledWith({ x: 180, animated: true })
    })

    it("show < and > by default", async () => {
      await renderList()
      await overflow()
      expect(screen.getByText("<", hidden)).toBeTruthy()
      expect(screen.getByText(">", hidden)).toBeTruthy()
    })

    it("show a custom content", async () => {
      await renderList({
        previousIcon: <Text>before</Text>,
        nextIcon: <Text>after</Text>,
      })
      await overflow()
      expect(screen.getByText("before", hidden)).toBeTruthy()
      expect(screen.getByText("after", hidden)).toBeTruthy()
    })
  })

  it("names the list of tabs and forwards id, testId and style", async () => {
    await renderList({
      accessibilityLabel: "Sections",
      id: "list-id",
      style: { width: 300 },
    })
    expect(scroll().props.accessibilityLabel).toBe("Sections")
    expect(screen.getByTestId("list").props.nativeID).toBe("list-id")
    expect(flatten(screen.getByTestId("list"))).toMatchObject({ width: 300 })
  })
})
