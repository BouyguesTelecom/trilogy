import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { Switch } from "./switch.web"

const switchEl = () => screen.getByTestId("switch")
const order = () =>
  [...switchEl().children].map((child) => child.tagName.toLowerCase())

describe("Switch web", () => {
  describe("structure", () => {
    it("renders a checkbox with the switch role", () => {
      render(<Switch testId="switch" label="Enable notifications" />)
      expect(switchEl().tagName).toBe("DIV")
      expect(switchEl()).toHaveClass("switch")
      const control = screen.getByRole("switch")
      expect(control.tagName).toBe("INPUT")
      expect(control).toHaveAttribute("type", "checkbox")
      expect(control).toHaveClass("switch-control")
    })

    it("forwards the ref and the class name", () => {
      const ref = createRef<HTMLDivElement>()
      render(<Switch ref={ref} testId="switch" className="custom" />)
      expect(ref.current).toBe(switchEl())
      expect(switchEl()).toHaveClass("custom")
    })

    it("gives its id to the checkbox, so a Label links to it with htmlFor", async () => {
      const user = userEvent.setup()
      render(
        <>
          <label htmlFor="focus-mode">Share across devices</label>
          <Switch id="focus-mode" />
        </>
      )
      const control = screen.getByRole("switch", {
        name: "Share across devices",
      })
      expect(control).toHaveAttribute("id", "focus-mode")
      await user.click(screen.getByText("Share across devices"))
      expect(control).toBeChecked()
    })

    it("can take the full width", () => {
      render(<Switch testId="switch" fullWidth />)
      expect(switchEl()).toHaveClass("switch--full-width")
    })

    it("is not full width by default", () => {
      render(<Switch testId="switch" />)
      expect(switchEl()).not.toHaveClass("switch--full-width")
    })
  })

  describe("label", () => {
    it("is optional", () => {
      render(<Switch testId="switch" accessibilityLabel="Notifications" />)
      expect(order()).toEqual(["input"])
      expect(switchEl().querySelector("label")).toBeNull()
    })

    it("is a bold Label linked to the control, which it names", () => {
      render(<Switch testId="switch" label="Enable notifications" />)
      const label = switchEl().querySelector("label") as HTMLLabelElement
      const control = screen.getByRole("switch", {
        name: "Enable notifications",
      })
      expect(label).toHaveClass("label", "label--size-base", "switch-label")
      expect(label).toHaveAttribute("for", control.id)
      expect(control.id).not.toBe("")
    })

    it("accepts an element", () => {
      render(<Switch label={<em>Enable</em>} />)
      expect(screen.getByRole("switch", { name: "Enable" })).toBeInTheDocument()
    })

    it("sits after the control by default", () => {
      render(<Switch testId="switch" label="Label" />)
      expect(order()).toEqual(["input", "label"])
    })

    it("sits after the control on the right", () => {
      render(<Switch testId="switch" label="Label" labelPlacement="right" />)
      expect(order()).toEqual(["input", "label"])
    })

    it("sits before the control on the left", () => {
      render(<Switch testId="switch" label="Label" labelPlacement="left" />)
      expect(order()).toEqual(["label", "input"])
    })

    it("gives each switch its own identifier", () => {
      render(
        <>
          <Switch label="First" />
          <Switch label="Second" />
        </>
      )
      const [first, second] = screen.getAllByRole("switch")
      expect(first.id).not.toBe(second.id)
    })
  })

  describe("state", () => {
    it("is off by default", () => {
      render(<Switch label="Label" />)
      expect(screen.getByRole("switch")).not.toBeChecked()
    })

    it("can be initially on", () => {
      render(<Switch label="Label" defaultChecked />)
      expect(screen.getByRole("switch")).toBeChecked()
    })

    it("turns on and off when the control is clicked", async () => {
      const user = userEvent.setup()
      render(<Switch label="Label" />)
      await user.click(screen.getByRole("switch"))
      expect(screen.getByRole("switch")).toBeChecked()
      await user.click(screen.getByRole("switch"))
      expect(screen.getByRole("switch")).not.toBeChecked()
    })

    it("turns on and off when the label is clicked, once", async () => {
      const user = userEvent.setup()
      const onCheckedChange = vi.fn()
      render(<Switch label="Label" onCheckedChange={onCheckedChange} />)
      await user.click(screen.getByText("Label"))
      expect(onCheckedChange).toHaveBeenCalledTimes(1)
      expect(screen.getByRole("switch")).toBeChecked()
    })

    it("turns on and off with the space key", async () => {
      const user = userEvent.setup()
      render(<Switch label="Label" />)
      await user.tab()
      expect(screen.getByRole("switch")).toHaveFocus()
      await user.keyboard(" ")
      expect(screen.getByRole("switch")).toBeChecked()
    })
  })

  describe("onCheckedChange", () => {
    it("reports the next value, then the event", async () => {
      const user = userEvent.setup()
      const onCheckedChange = vi.fn()
      render(<Switch label="Label" onCheckedChange={onCheckedChange} />)
      await user.click(screen.getByRole("switch"))
      expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything())
      await user.click(screen.getByRole("switch"))
      expect(onCheckedChange).toHaveBeenLastCalledWith(false, expect.anything())
    })

    it("lets the consumer stop the propagation of the event", async () => {
      const user = userEvent.setup()
      const parent = vi.fn()
      render(
        <div onChange={parent}>
          <Switch
            label="Label"
            onCheckedChange={(_, event) => event.stopPropagation?.()}
          />
        </div>
      )
      await user.click(screen.getByRole("switch"))
      expect(parent).not.toHaveBeenCalled()
    })

    it("reports a controlled change without applying it until updated", async () => {
      const user = userEvent.setup()
      const onCheckedChange = vi.fn()
      const tree = (checked: boolean) => (
        <Switch
          label="Controlled"
          checked={checked}
          onCheckedChange={onCheckedChange}
        />
      )
      const { rerender } = render(tree(false))
      await user.click(screen.getByRole("switch"))
      expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything())
      expect(screen.getByRole("switch")).not.toBeChecked()
      rerender(tree(true))
      expect(screen.getByRole("switch")).toBeChecked()
    })
  })

  describe("disabled", () => {
    it("disables the control and ignores clicks on the label", async () => {
      const user = userEvent.setup()
      const onCheckedChange = vi.fn()
      render(
        <Switch label="Label" disabled onCheckedChange={onCheckedChange} />
      )
      expect(screen.getByRole("switch")).toBeDisabled()
      await user.click(screen.getByText("Label"))
      expect(onCheckedChange).not.toHaveBeenCalled()
      expect(screen.getByRole("switch")).not.toBeChecked()
    })
  })

  describe("accessibility", () => {
    it("can be named by accessibilityLabel instead of its label", () => {
      render(<Switch label="Visible" accessibilityLabel="Notifications" />)
      expect(
        screen.getByRole("switch", { name: "Notifications" })
      ).toBeInTheDocument()
    })
  })
})
