import type { ComponentProps } from "react"
import { fireEvent, render, screen } from "@testing-library/react-native"
import { Text } from "react-native"

import { TabList } from "./list/tabList.native"
import { TabPanel } from "./panel/tabPanel.native"
import { TabPanels } from "./panels/tabPanels.native"
import { Tab } from "./tab/tab.native"
import { Tabs } from "./tabs.native"

const hidden = { includeHiddenElements: true }
const tab = (name: string) => screen.getByRole("tab", { name })
const state = (name: string) => tab(name).props.accessibilityState

const renderTabs = (props: Partial<ComponentProps<typeof Tabs>> = {}) =>
  render(
    <Tabs testId="tabs" {...props}>
      <TabList accessibilityLabel="Sections" testId="list">
        <Tab>One</Tab>
        <Tab>Two</Tab>
        <Tab>Three</Tab>
      </TabList>
      <TabPanels>
        <TabPanel>
          <Text>Panel one</Text>
        </TabPanel>
        <TabPanel>
          <Text>Panel two</Text>
        </TabPanel>
        <TabPanel>
          <Text>Panel three</Text>
        </TabPanel>
      </TabPanels>
    </Tabs>
  )

describe("Tabs native", () => {
  describe("structure", () => {
    it("renders a labelled list of tabs", async () => {
      await renderTabs()
      expect(
        screen.getByTestId("tab-list-scroll").props.accessibilityRole
      ).toBe("tablist")
      expect(
        screen.getByTestId("tab-list-scroll").props.accessibilityLabel
      ).toBe("Sections")
      expect(screen.getAllByRole("tab")).toHaveLength(3)
    })

    it("selects the first tab and shows the first panel by default", async () => {
      await renderTabs()
      expect(state("One")).toMatchObject({ selected: true })
      expect(state("Two")).toMatchObject({ selected: false })
      expect(screen.getByText("Panel one")).toBeTruthy()
      expect(screen.queryByText("Panel two")).toBeNull()
    })
  })

  describe("selection", () => {
    it("starts on defaultValue and moves on press when uncontrolled", async () => {
      await renderTabs({ defaultValue: 1 })
      expect(state("Two")).toMatchObject({ selected: true })
      await fireEvent.press(tab("Three"))
      expect(state("Three")).toMatchObject({ selected: true })
      expect(screen.getByText("Panel three")).toBeTruthy()
      expect(screen.queryByText("Panel two")).toBeNull()
    })

    it("reports the value then the event", async () => {
      const onValueChange = jest.fn()
      await renderTabs({ onChange: onValueChange })
      await fireEvent.press(tab("Three"))
      expect(onValueChange).toHaveBeenCalledTimes(1)
      expect(onValueChange.mock.calls[0][0]).toBe(2)
      expect(onValueChange.mock.calls[0]).toHaveLength(2)
    })

    it("does not report the tab that is already selected", async () => {
      const onValueChange = jest.fn()
      await renderTabs({ onChange: onValueChange })
      await fireEvent.press(tab("One"))
      expect(onValueChange).not.toHaveBeenCalled()
    })

    it("follows value when controlled", async () => {
      const onValueChange = jest.fn()
      const { rerender } = await renderTabs({
        value: 0,
        onChange: onValueChange,
      })
      await fireEvent.press(tab("Two"))
      expect(onValueChange).toHaveBeenCalledWith(1, expect.anything())
      expect(state("One")).toMatchObject({ selected: true })
      await rerender(
        <Tabs value={1}>
          <TabList>
            <Tab>One</Tab>
            <Tab>Two</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <Text>Panel one</Text>
            </TabPanel>
            <TabPanel>
              <Text>Panel two</Text>
            </TabPanel>
          </TabPanels>
        </Tabs>
      )
      expect(state("Two")).toMatchObject({ selected: true })
    })

    it("pairs tabs and panels by their value", async () => {
      await render(
        <Tabs defaultValue="b">
          <TabList>
            <Tab value="a">A</Tab>
            <Tab value="b">B</Tab>
          </TabList>
          <TabPanels>
            <TabPanel value="b">
              <Text>Panel b</Text>
            </TabPanel>
            <TabPanel value="a">
              <Text>Panel a</Text>
            </TabPanel>
          </TabPanels>
        </Tabs>
      )
      expect(screen.getByText("Panel b")).toBeTruthy()
      await fireEvent.press(tab("A"))
      expect(screen.getByText("Panel a")).toBeTruthy()
    })
  })

  describe("disabled", () => {
    it("cannot be selected", async () => {
      const onValueChange = jest.fn()
      await render(
        <Tabs onChange={onValueChange}>
          <TabList>
            <Tab>One</Tab>
            <Tab disabled>Two</Tab>
          </TabList>
        </Tabs>
      )
      expect(state("Two")).toMatchObject({ disabled: true })
      await fireEvent.press(tab("Two"))
      expect(onValueChange).not.toHaveBeenCalled()
    })
  })

  describe("label", () => {
    it("keeps a hidden bold copy that holds the width when selected", async () => {
      await renderTabs()
      expect(screen.getAllByText("One", hidden)).toHaveLength(2)
      expect(screen.getAllByText("One")).toHaveLength(1)
    })
  })

  it("forwards testId, id and style of the tabs and the panel", async () => {
    await render(
      <Tabs id="tabs-id" testId="tabs" style={{ width: 240 }}>
        <TabPanels testId="panels">
          <TabPanel testId="panel" style={{ padding: 4 }}>
            <Text>Panel one</Text>
          </TabPanel>
        </TabPanels>
      </Tabs>
    )
    expect(screen.getByTestId("tabs").props.nativeID).toBe("tabs-id")
    expect(screen.getByTestId("tabs").props.style).toMatchObject({ width: 240 })
    expect(screen.getByTestId("panels")).toBeTruthy()
    expect(screen.getByTestId("panel").props.style).toMatchObject({
      padding: 4,
    })
  })

  it.each([
    ["a tab", () => <Tab>One</Tab>],
    ["a tab list", () => <TabList />],
    [
      "a panel",
      () => (
        <TabPanel>
          <Text>Panel</Text>
        </TabPanel>
      ),
    ],
  ])("throws when %s is outside a Tabs", async (_, element) => {
    const error = jest.spyOn(console, "error").mockImplementation(() => {})
    await expect(render(element())).rejects.toThrow(
      /must be inside a (Tabs|TabList)/
    )
    error.mockRestore()
  })
})
