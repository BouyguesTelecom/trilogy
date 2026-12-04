import type { ComponentProps } from "react"
import { render, screen } from "@testing-library/react-native"
import { processColor, Text } from "react-native"

import { theme } from "../../constants/theme"
import { TimelineItemContent } from "./content/timelineItemContent.native"
import { TimelineItem } from "./item/timelineItem.native"
import { TimelineItemMarker } from "./marker/timelineItemMarker.native"
import { Timeline } from "./timeline.native"

const light = theme.colors.light
const HIDDEN = { includeHiddenElements: true }
const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))
const items = () => screen.getAllByTestId("item")
const markers = () => screen.getAllByTestId("timeline-item-marker", HIDDEN)
const color = (node: { props: { style?: unknown } }, key: string) =>
  processColor(flatten(node)[key] as string)

const renderTimeline = (props: Partial<ComponentProps<typeof Timeline>> = {}) =>
  render(
    <Timeline accessibilityLabel="Order" testId="timeline" {...props}>
      <TimelineItem testId="item" state="completed">
        <TimelineItemContent>
          <Text>Ordered</Text>
        </TimelineItemContent>
      </TimelineItem>
      <TimelineItem testId="item" state="current">
        <TimelineItemContent>
          <Text>Shipped</Text>
        </TimelineItemContent>
      </TimelineItem>
      <TimelineItem testId="item">
        <TimelineItemContent>
          <Text>Delivered</Text>
        </TimelineItemContent>
      </TimelineItem>
    </Timeline>
  )

describe("Timeline native", () => {
  describe("structure", () => {
    it("renders a named list with one item per step", async () => {
      await renderTimeline()
      expect(screen.getByLabelText("Order").props.role).toBe("list")
      expect(items()).toHaveLength(3)
    })

    it("is vertical by default", async () => {
      await renderTimeline()
      expect(flatten(screen.getByLabelText("Order")).flexDirection).toBe(
        "column"
      )
    })

    it("can be horizontal, with items sharing the width", async () => {
      await renderTimeline({ orientation: "horizontal" })
      expect(flatten(screen.getByLabelText("Order")).flexDirection).toBe("row")
      expect(flatten(items()[0]).flex).toBe(1)
    })
  })

  describe("state", () => {
    it("marks the current item as selected", async () => {
      await renderTimeline()
      expect(items().map((i) => i.props.accessibilityState.selected)).toEqual([
        false,
        true,
        false,
      ])
    })
  })

  describe("markers", () => {
    it("fills the markers dark, and the upcoming one without circle", async () => {
      await renderTimeline()
      expect(color(markers()[0], "backgroundColor")).toBe(
        processColor(light.backgroundSecondary)
      )
      expect(color(markers()[1], "backgroundColor")).toBe(
        processColor(light.backgroundSecondary)
      )
      expect(color(markers()[2], "backgroundColor")).toBe(
        processColor(light.backgroundPressed)
      )
    })

    it("is 32 wide when filled, and 16 when it is the small upcoming one", async () => {
      await renderTimeline()
      expect(markers().map((m) => flatten(m).width)).toEqual([
        theme.spacings.spacingXl,
        theme.spacings.spacingXl,
        theme.spacings.spacingMd,
      ])
    })

    it("numbers the current and upcoming items, and keeps the check", async () => {
      await renderTimeline({ numbered: true })
      expect(screen.queryByText("1", HIDDEN)).toBeNull()
      expect(screen.getByText("2", HIDDEN)).toBeTruthy()
      expect(screen.getByText("3", HIDDEN)).toBeTruthy()
    })

    it("shows the children of a TimelineItemMarker instead, whatever the state", async () => {
      await render(
        <Timeline numbered>
          <TimelineItem testId="item" state="completed">
            <TimelineItemMarker>
              <Text>done</Text>
            </TimelineItemMarker>
          </TimelineItem>
          <TimelineItem testId="item" state="current">
            <TimelineItemMarker>
              <Text>now</Text>
            </TimelineItemMarker>
          </TimelineItem>
        </Timeline>
      )
      expect(screen.getByText("done", HIDDEN)).toBeTruthy()
      expect(screen.getByText("now", HIDDEN)).toBeTruthy()
      expect(screen.queryByText("2", HIDDEN)).toBeNull()
    })

    it("keeps the marker in the rail, wherever it is written", async () => {
      await render(
        <Timeline>
          <TimelineItem testId="item">
            <TimelineItemContent>
              <Text>Delivered</Text>
            </TimelineItemContent>
            <TimelineItemMarker>
              <Text>x</Text>
            </TimelineItemMarker>
          </TimelineItem>
        </Timeline>
      )
      expect(screen.queryByText("x")).toBeNull()
      expect(screen.getByText("x", HIDDEN)).toBeTruthy()
    })
  })

  describe("status", () => {
    it("colors the marker of the item, whatever its state", async () => {
      await render(
        <Timeline>
          <TimelineItem testId="item" state="completed" status="success" />
          <TimelineItem testId="item" state="upcoming" status="error" />
          <TimelineItem testId="item" />
        </Timeline>
      )
      expect(markers().map((m) => color(m, "backgroundColor"))).toEqual([
        processColor(light.backgroundSuccess),
        processColor(light.backgroundError),
        processColor(light.backgroundPressed),
      ])
    })

    it("is passed to the state text builder", async () => {
      const getStateText = jest.fn(() => "text")
      await render(
        <Timeline getStateText={getStateText}>
          <TimelineItem testId="item" state="current" status="warning" />
        </Timeline>
      )
      expect(getStateText).toHaveBeenCalledWith("current", "warning")
    })
  })

  describe("connectors", () => {
    it("links the items, except after the last one", async () => {
      await renderTimeline()
      const connectors = screen.getAllByTestId(
        "timeline-item-connector",
        HIDDEN
      )
      expect(connectors).toHaveLength(2)
      expect(color(connectors[0], "backgroundColor")).toBe(
        processColor(light.borderMain)
      )
    })

    it("greys the connector of an upcoming item", async () => {
      await render(
        <Timeline>
          <TimelineItem testId="item" />
          <TimelineItem testId="item" />
        </Timeline>
      )
      expect(
        color(
          screen.getByTestId("timeline-item-connector", HIDDEN),
          "backgroundColor"
        )
      ).toBe(processColor(light.borderPrimary))
    })
  })

  describe("state text", () => {
    it("is written by each item by default", async () => {
      await renderTimeline()
      expect(screen.getByText("Completed")).toBeTruthy()
      expect(screen.getByText("In progress")).toBeTruthy()
      expect(screen.getByText("Upcoming")).toBeTruthy()
    })

    it("uses the translated state text", async () => {
      await renderTimeline({
        getStateText: (state) =>
          ({ completed: "Terminé", current: "En cours", upcoming: "A venir" })[
            state
          ],
      })
      expect(screen.getByText("Terminé")).toBeTruthy()
      expect(screen.getByText("En cours")).toBeTruthy()
    })

    it("is hidden when the state text is empty", async () => {
      await renderTimeline({ getStateText: () => "" })
      expect(screen.queryByText("Completed")).toBeNull()
      expect(screen.getByText("Ordered")).toBeTruthy()
    })
  })

  describe("TimelineItemContent", () => {
    it("wraps what it is given", async () => {
      await render(
        <Timeline>
          <TimelineItem testId="item">
            <TimelineItemContent testId="content">
              <Text>Title</Text>
              <Text>Description</Text>
            </TimelineItemContent>
          </TimelineItem>
        </Timeline>
      )
      expect(screen.getByTestId("content").children).toHaveLength(2)
    })
  })

  describe("errors", () => {
    it("requires a timeline around an item", async () => {
      const error = jest.spyOn(console, "error").mockImplementation(() => {})
      await expect(render(<TimelineItem testId="item" />)).rejects.toThrow(
        "TimelineItem must be inside a Timeline"
      )
      error.mockRestore()
    })
  })
})
