import { createRef, type ComponentProps } from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TabList } from "./list/tabList.web"
import { TabPanel } from "./panel/tabPanel.web"
import { TabPanels } from "./panels/tabPanels.web"
import { Tab } from "./tab/tab.web"
import { Tabs } from "./tabs.web"

const tab = (name: string) => screen.getByRole("tab", { name })
const selected = () =>
  screen
    .getAllByRole("tab")
    .filter((t) => t.getAttribute("aria-selected") === "true")

const renderTabs = (props: Partial<ComponentProps<typeof Tabs>> = {}) =>
  render(
    <Tabs testId="tabs" {...props}>
      <TabList accessibilityLabel="Sections">
        <Tab>One</Tab>
        <Tab>Two</Tab>
        <Tab>Three</Tab>
      </TabList>
      <TabPanels>
        <TabPanel>Panel one</TabPanel>
        <TabPanel>Panel two</TabPanel>
        <TabPanel>Panel three</TabPanel>
      </TabPanels>
    </Tabs>
  )

describe("Tabs web", () => {
  describe("structure", () => {
    it("renders a labelled tablist of tabs and the panel of the selected one", () => {
      renderTabs()
      expect(screen.getByRole("tablist", { name: "Sections" })).toHaveAttribute(
        "aria-orientation",
        "horizontal"
      )
      expect(screen.getAllByRole("tab")).toHaveLength(3)
      expect(screen.getAllByRole("tabpanel")).toHaveLength(1)
    })

    it("selects the first tab and shows the first panel by default", () => {
      renderTabs()
      expect(selected()).toEqual([tab("One")])
      expect(screen.getByText("Panel one")).toBeInTheDocument()
      expect(screen.queryByText("Panel two")).not.toBeInTheDocument()
    })

    it("links the selected tab and its panel", () => {
      renderTabs({ defaultValue: 1 })
      const panel = screen.getByRole("tabpanel")
      expect(tab("Two")).toHaveAttribute("aria-controls", panel.id)
      expect(panel).toHaveAttribute("aria-labelledby", tab("Two").id)
      expect(panel).toHaveAccessibleName("Two")
      expect(tab("One")).not.toHaveAttribute("aria-controls")
    })

    it("makes the panel reachable by keyboard", () => {
      renderTabs()
      expect(screen.getByRole("tabpanel")).toHaveAttribute("tabindex", "0")
    })
  })

  describe("selection", () => {
    it("starts on defaultValue and moves on click when uncontrolled", () => {
      renderTabs({ defaultValue: 1 })
      expect(selected()).toEqual([tab("Two")])
      fireEvent.click(tab("Three"))
      expect(selected()).toEqual([tab("Three")])
      expect(screen.getByText("Panel three")).toBeInTheDocument()
      expect(screen.queryByText("Panel two")).not.toBeInTheDocument()
    })

    it("reports the value then the event", () => {
      const onValueChange = vi.fn()
      renderTabs({ onChange: onValueChange })
      fireEvent.click(tab("Three"))
      expect(onValueChange).toHaveBeenCalledTimes(1)
      expect(onValueChange.mock.calls[0][0]).toBe(2)
      expect(onValueChange.mock.calls[0][1]).toMatchObject({ type: "click" })
    })

    it("does not report the tab that is already selected", () => {
      const onValueChange = vi.fn()
      renderTabs({ onChange: onValueChange })
      fireEvent.click(tab("One"))
      expect(onValueChange).not.toHaveBeenCalled()
    })

    it("follows value and does not move by itself when controlled", () => {
      const onValueChange = vi.fn()
      const { rerender } = renderTabs({ value: 0, onChange: onValueChange })
      fireEvent.click(tab("Two"))
      expect(onValueChange).toHaveBeenCalledWith(1, expect.anything())
      expect(selected()).toEqual([tab("One")])
      rerender(
        <Tabs value={1}>
          <TabList>
            <Tab>One</Tab>
            <Tab>Two</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>Panel one</TabPanel>
            <TabPanel>Panel two</TabPanel>
          </TabPanels>
        </Tabs>
      )
      expect(selected()).toEqual([tab("Two")])
    })

    it("pairs tabs and panels by their value", () => {
      render(
        <Tabs defaultValue="b">
          <TabList>
            <Tab value="a">A</Tab>
            <Tab value="b">B</Tab>
          </TabList>
          <TabPanels>
            <TabPanel value="b">Panel b</TabPanel>
            <TabPanel value="a">Panel a</TabPanel>
          </TabPanels>
        </Tabs>
      )
      expect(selected()).toEqual([tab("B")])
      expect(screen.getByText("Panel b")).toBeInTheDocument()
      fireEvent.click(tab("A"))
      expect(screen.getByText("Panel a")).toBeInTheDocument()
    })

    it("shows no panel when no tab has the value", () => {
      renderTabs({ defaultValue: "missing" })
      expect(selected()).toEqual([])
      expect(screen.queryByRole("tabpanel")).not.toBeInTheDocument()
    })
  })

  describe("keyboard", () => {
    it("gives the tab stop to the selected tab only", () => {
      renderTabs({ defaultValue: 1 })
      expect(tab("Two")).toHaveAttribute("tabindex", "0")
      expect(tab("One")).toHaveAttribute("tabindex", "-1")
      expect(tab("Three")).toHaveAttribute("tabindex", "-1")
    })

    it("moves the focus with the arrows without selecting, looping", () => {
      const onValueChange = vi.fn()
      renderTabs({ defaultValue: 2, onChange: onValueChange })
      fireEvent.keyDown(tab("Three"), { key: "ArrowRight" })
      expect(tab("One")).toHaveFocus()
      fireEvent.keyDown(tab("One"), { key: "ArrowLeft" })
      expect(tab("Three")).toHaveFocus()
      expect(onValueChange).not.toHaveBeenCalled()
      expect(selected()).toEqual([tab("Three")])
    })

    it("reaches the first and last tabs with Home and End", () => {
      renderTabs()
      fireEvent.keyDown(tab("One"), { key: "End" })
      expect(tab("Three")).toHaveFocus()
      fireEvent.keyDown(tab("Three"), { key: "Home" })
      expect(tab("One")).toHaveFocus()
    })

    it("ignores other keys", () => {
      renderTabs()
      tab("One").focus()
      fireEvent.keyDown(tab("One"), { key: "a" })
      expect(tab("One")).toHaveFocus()
    })

    it("reverses the arrows in a right-to-left context", () => {
      renderTabs()
      screen.getByRole("tablist").style.direction = "rtl"
      fireEvent.keyDown(tab("One"), { key: "ArrowRight" })
      expect(tab("Three")).toHaveFocus()
    })
  })

  describe("disabled", () => {
    const renderDisabled = (props: Partial<ComponentProps<typeof Tabs>> = {}) =>
      render(
        <Tabs {...props}>
          <TabList>
            <Tab>One</Tab>
            <Tab disabled>Two</Tab>
            <Tab>Three</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>Panel one</TabPanel>
            <TabPanel>Panel two</TabPanel>
            <TabPanel>Panel three</TabPanel>
          </TabPanels>
        </Tabs>
      )

    it("cannot be selected", () => {
      const onValueChange = vi.fn()
      renderDisabled({ onChange: onValueChange })
      expect(tab("Two")).toBeDisabled()
      fireEvent.click(tab("Two"))
      expect(onValueChange).not.toHaveBeenCalled()
    })

    it("is skipped by the arrows", () => {
      renderDisabled()
      fireEvent.keyDown(tab("One"), { key: "ArrowRight" })
      expect(tab("Three")).toHaveFocus()
    })

    it("gives the tab stop to the first enabled tab when the selected one is disabled", () => {
      renderDisabled({ defaultValue: 1 })
      expect(tab("One")).toHaveAttribute("tabindex", "0")
    })
  })

  describe("forwarded props", () => {
    it("forwards id, className, ref, testId and style of the tabs", () => {
      const ref = createRef<HTMLDivElement>()
      render(
        <Tabs
          ref={ref}
          id="tabs-id"
          className="custom"
          testId="tabs"
          style={{ width: 300 }}
        >
          <TabList>
            <Tab>One</Tab>
          </TabList>
        </Tabs>
      )
      expect(screen.getByTestId("tabs")).toBe(ref.current)
      expect(ref.current).toHaveAttribute("id", "tabs-id")
      expect(ref.current).toHaveClass("tabs", "custom")
      expect(ref.current).toHaveStyle({ width: "300px" })
    })

    it("forwards the props of the list, the panels and the panel", () => {
      const list = createRef<HTMLDivElement>()
      const panels = createRef<HTMLDivElement>()
      const panel = createRef<HTMLDivElement>()
      render(
        <Tabs>
          <TabList ref={list} id="list-id" testId="list" className="list">
            <Tab>One</Tab>
          </TabList>
          <TabPanels
            ref={panels}
            id="panels-id"
            testId="panels"
            className="panels"
          >
            <TabPanel ref={panel} testId="panel" className="panel">
              Panel one
            </TabPanel>
          </TabPanels>
        </Tabs>
      )
      expect(screen.getByTestId("list")).toBe(list.current)
      expect(list.current).toHaveClass("tab-list", "list")
      expect(list.current).toHaveAttribute("id", "list-id")
      expect(screen.getByTestId("panels")).toBe(panels.current)
      expect(panels.current).toHaveClass("tab-panels", "panels")
      expect(screen.getByTestId("panel")).toBe(panel.current)
      expect(panel.current).toHaveClass("tab-panel", "panel")
    })
  })

  it.each([
    ["a tab", () => <Tab>One</Tab>],
    ["a tab list", () => <TabList />],
    ["a panel", () => <TabPanel>Panel</TabPanel>],
  ])("throws when %s is outside a Tabs", (_, element) => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {})
    expect(() => render(element())).toThrow(/must be inside a (Tabs|TabList)/)
    error.mockRestore()
  })
})
