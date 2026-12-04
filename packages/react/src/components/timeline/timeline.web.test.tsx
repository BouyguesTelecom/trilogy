import { createRef, type ComponentProps } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TimelineItemContent } from "./content/timelineItemContent.web"
import { TimelineItem } from "./item/timelineItem.web"
import { TimelineItemMarker } from "./marker/timelineItemMarker.web"
import { Timeline } from "./timeline.web"

const items = () => screen.getAllByRole("listitem")
const marker = (item: HTMLElement) =>
  item.querySelector(".timeline-item-marker") as HTMLElement
const connector = (item: HTMLElement) =>
  item.querySelector(".timeline-item-connector")

const renderTimeline = (props: Partial<ComponentProps<typeof Timeline>> = {}) =>
  render(
    <Timeline accessibilityLabel="Order" testId="timeline" {...props}>
      <TimelineItem state="completed">
        <TimelineItemContent>Ordered</TimelineItemContent>
      </TimelineItem>
      <TimelineItem state="current">
        <TimelineItemContent>Shipped</TimelineItemContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineItemContent>Delivered</TimelineItemContent>
      </TimelineItem>
    </Timeline>
  )

describe("Timeline web", () => {
  describe("structure", () => {
    it("renders a named list with one item per step", () => {
      renderTimeline()
      expect(screen.getByRole("list", { name: "Order" })).toBeInTheDocument()
      expect(items()).toHaveLength(3)
      expect(items()[0]).toHaveClass("timeline-item")
    })

    it("is vertical by default", () => {
      renderTimeline()
      expect(screen.getByTestId("timeline")).toHaveClass("timeline--vertical")
    })

    it("can be horizontal", () => {
      renderTimeline({ orientation: "horizontal" })
      expect(screen.getByTestId("timeline")).toHaveClass("timeline--horizontal")
    })

    it("forwards the ref and the class name", () => {
      const ref = createRef<HTMLOListElement>()
      renderTimeline({ ref, className: "custom" })
      expect(ref.current).toBe(screen.getByTestId("timeline"))
      expect(screen.getByTestId("timeline")).toHaveClass("custom")
    })
  })

  describe("state", () => {
    it("marks the current item as the current step", () => {
      renderTimeline()
      expect(items().map((i) => i.getAttribute("aria-current"))).toEqual([
        null,
        "step",
        null,
      ])
    })

    it("is upcoming by default", () => {
      renderTimeline()
      expect(items()[2]).toHaveClass("timeline-item--upcoming")
    })

    it("hides the markers from assistive technologies", () => {
      renderTimeline()
      expect(marker(items()[0]).parentElement).toHaveAttribute(
        "aria-hidden",
        "true"
      )
    })
  })

  describe("markers", () => {
    it("shows a check when completed", () => {
      renderTimeline()
      expect(marker(items()[0])).toHaveClass("timeline-item-marker--check")
      expect(marker(items()[0]).querySelector("svg")).toBeInTheDocument()
    })

    it("shows a dot when current or upcoming", () => {
      renderTimeline()
      expect(marker(items()[1])).toHaveClass("timeline-item-marker--dot")
      expect(marker(items()[2])).toHaveClass("timeline-item-marker--dot")
    })

    it("numbers the current and upcoming items, and keeps the check", () => {
      renderTimeline({ numbered: true })
      expect(marker(items()[0])).toHaveClass("timeline-item-marker--check")
      expect(marker(items()[1])).toHaveTextContent("2")
      expect(marker(items()[2])).toHaveTextContent("3")
    })

    it("shows the children of a TimelineItemMarker instead, whatever the state", () => {
      render(
        <Timeline numbered>
          <TimelineItem state="completed">
            <TimelineItemMarker testId="m1">
              <i data-testid="done" />
            </TimelineItemMarker>
          </TimelineItem>
          <TimelineItem state="current">
            <TimelineItemMarker testId="m2">
              <i data-testid="now" />
            </TimelineItemMarker>
          </TimelineItem>
        </Timeline>
      )
      expect(screen.getByTestId("m1")).toHaveClass(
        "timeline-item-marker--custom"
      )
      expect(screen.getByTestId("m1")).toContainElement(
        screen.getByTestId("done")
      )
      expect(screen.getByTestId("m2")).toContainElement(
        screen.getByTestId("now")
      )
      expect(screen.getByTestId("m1").querySelector("svg")).toBeNull()
    })

    it("keeps the marker in the rail, wherever it is written", () => {
      render(
        <Timeline>
          <TimelineItem>
            <TimelineItemContent>Delivered</TimelineItemContent>
            <TimelineItemMarker testId="m">x</TimelineItemMarker>
          </TimelineItem>
        </Timeline>
      )
      expect(screen.getByTestId("m").parentElement).toHaveClass(
        "timeline-item-rail"
      )
    })
  })

  describe("status", () => {
    it("colors the marker of the item, whatever its state", () => {
      render(
        <Timeline>
          <TimelineItem state="completed" status="success" />
          <TimelineItem state="upcoming" status="error" />
          <TimelineItem />
        </Timeline>
      )
      expect(items()[0]).toHaveClass("timeline-item--status-success")
      expect(items()[1]).toHaveClass(
        "timeline-item--upcoming",
        "timeline-item--status-error"
      )
      expect(items()[2].className).not.toContain("status")
    })

    it("is passed to the state text builder", () => {
      const getStateText = vi.fn(() => "text")
      render(
        <Timeline getStateText={getStateText}>
          <TimelineItem state="current" status="warning" />
        </Timeline>
      )
      expect(getStateText).toHaveBeenCalledWith("current", "warning")
    })
  })

  describe("connectors", () => {
    it("links the items, except after the last one", () => {
      renderTimeline()
      expect(connector(items()[0])).toBeInTheDocument()
      expect(connector(items()[1])).toBeInTheDocument()
      expect(connector(items()[2])).toBeNull()
    })
  })

  describe("state text", () => {
    it("is written by each item by default", () => {
      renderTimeline()
      expect(
        items().map(
          (i) => i.querySelector(".timeline-item-caption")?.textContent
        )
      ).toEqual(["Completed", "In progress", "Upcoming"])
    })

    it("uses the translated state text", () => {
      renderTimeline({
        getStateText: (state) =>
          ({ completed: "Terminé", current: "En cours", upcoming: "A venir" })[
            state
          ],
      })
      expect(screen.getByText("Terminé")).toBeInTheDocument()
      expect(screen.getByText("En cours")).toBeInTheDocument()
      expect(screen.getByText("A venir")).toBeInTheDocument()
    })

    it("is hidden when the state text is empty", () => {
      renderTimeline({ getStateText: () => "" })
      expect(document.querySelector(".timeline-item-caption")).toBeNull()
    })

    it("comes before the content of the item", () => {
      renderTimeline()
      const body = items()[0].querySelector(".timeline-item-body")
      expect(body?.children[0]).toHaveTextContent("Completed")
      expect(body?.children[1]).toHaveTextContent("Ordered")
    })
  })

  describe("TimelineItemContent", () => {
    it("wraps what it is given", () => {
      render(
        <Timeline>
          <TimelineItem>
            <TimelineItemContent testId="content" className="custom">
              <b>Title</b>
              <p>Description</p>
            </TimelineItemContent>
          </TimelineItem>
        </Timeline>
      )
      const content = screen.getByTestId("content")
      expect(content).toHaveClass("timeline-item-content", "custom")
      expect(content.children).toHaveLength(2)
    })
  })

  describe("errors", () => {
    it("requires a timeline around an item", () => {
      const error = vi.spyOn(console, "error").mockImplementation(() => {})
      expect(() => render(<TimelineItem />)).toThrow(
        "TimelineItem must be inside a Timeline"
      )
      error.mockRestore()
    })
  })
})
