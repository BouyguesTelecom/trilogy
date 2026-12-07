import { createRequire } from "node:module"
import { resolve } from "node:path"
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DrawerBody } from "./body/drawerBody.web"
import { DrawerClose } from "./close/drawerClose.web"
import { DrawerContent } from "./content/drawerContent.web"
import { Drawer } from "./drawer.web"
import { DrawerTrigger } from "./trigger/drawerTrigger.web"

describe("Drawer", () => {
  it("does not start dragging from a scrollable body", () => {
    render(
      <Drawer defaultOpen draggable snapPoints={[0.25, 0.5]}>
        <DrawerContent>
          <DrawerBody testId="body">Long content</DrawerBody>
        </DrawerContent>
      </Drawer>
    )
    const body = screen.getByTestId("body")
    Object.defineProperties(body, {
      scrollHeight: { value: 1000 },
      clientHeight: { value: 100 },
    })
    body.style.overflowY = "auto"
    const panel = screen.getByRole("dialog")
    fireEvent.pointerDown(body, { button: 0, pointerId: 1, clientY: 0 })
    expect(panel).not.toHaveAttribute("data-dragging")
    fireEvent.pointerDown(panel, { button: 0, pointerId: 2, clientY: 0 })
    expect(panel).toHaveAttribute("data-dragging", "true")
  })
  it("does not start dragging by default and cancels an active gesture when disabled", () => {
    const close = vi.fn()
    const children = <DrawerContent>Body</DrawerContent>
    const { rerender } = render(
      <Drawer defaultOpen onClose={close}>
        {children}
      </Drawer>
    )
    const panel = screen.getByRole("dialog")
    expect(panel).toHaveAttribute("data-draggable", "false")
    fireEvent.pointerDown(panel, { button: 0, pointerId: 1, clientY: 0 })
    expect(panel).not.toHaveAttribute("data-dragging")
    rerender(
      <Drawer defaultOpen draggable onClose={close}>
        {children}
      </Drawer>
    )
    fireEvent.pointerDown(panel, { button: 0, pointerId: 1, clientY: 0 })
    rerender(
      <Drawer defaultOpen draggable={false} onClose={close}>
        {children}
      </Drawer>
    )
    fireEvent.pointerUp(panel, { button: 0, pointerId: 1, clientY: 900 })
    expect(panel).not.toHaveAttribute("data-dragging")
    expect(close).not.toHaveBeenCalled()
  })
  it("supports side and closes through close action", () => {
    const change = vi.fn()
    render(
      <Drawer
        side="right"
        draggable
        snapPoints={[0.25, 0.5, 1]}
        onChange={change}
      >
        <DrawerTrigger>Open</DrawerTrigger>
        <DrawerContent>
          Drawer content
          <DrawerClose />
        </DrawerContent>
      </Drawer>
    )
    fireEvent.click(screen.getByRole("button", { name: "Open" }))
    const dialog = screen.getByRole("dialog")
    expect(dialog).toHaveClass("drawer-content--right")
    expect(dialog).toHaveAttribute("data-draggable", "true")
    fireEvent.click(screen.getByRole("button", { name: "Close" }))
    expect(change.mock.calls).toEqual([
      [true, expect.anything()],
      [false, expect.anything()],
    ])
  })

  it("displays an overlay, blocks backdrop closing when requested and closes with Escape", () => {
    const change = vi.fn()
    const close = vi.fn()
    render(
      <Drawer defaultOpen unClosable onChange={change} onClose={close}>
        <DrawerTrigger>Open</DrawerTrigger>
        <DrawerContent>
          <DrawerClose />
        </DrawerContent>
      </Drawer>
    )
    const dialog = screen.getByRole("dialog")
    expect(dialog).toHaveAttribute("aria-modal", "true")
    expect(dialog.closest(".drawer-overlay")).toBeTruthy()
    const backdrop =
      document.querySelector<HTMLButtonElement>(".drawer-backdrop")!
    expect(backdrop).toBeDisabled()
    fireEvent.click(backdrop)
    expect(close).not.toHaveBeenCalled()
    fireEvent.keyDown(dialog, { key: "Escape" })
    expect(change).toHaveBeenCalledWith(false, expect.anything())
    expect(close).toHaveBeenCalledWith(change.mock.calls[0][1])
    expect(screen.getByRole("button", { name: "Open" })).toHaveFocus()
  })

  it("uses valid snap ratios and supports keyboard adjustment", () => {
    render(
      <Drawer defaultOpen draggable side="bottom" snapPoints={[0.25, 0.5, 1]}>
        <DrawerContent>Body</DrawerContent>
      </Drawer>
    )
    const panel = screen.getByRole("dialog")
    expect(panel.style.height).toBe("25vh")
    fireEvent.keyDown(panel, { key: "ArrowUp" })
    expect(panel.style.height).toBe("50vh")
  })

  it.each(["left", "right"] as const)(
    "sets the %s drawer width from its snap point",
    (side) => {
      render(
        <Drawer defaultOpen draggable side={side} snapPoints={[0.25, 0.5]}>
          <DrawerContent>Body</DrawerContent>
        </Drawer>
      )
      const panel = screen.getByRole("dialog")
      expect(panel.style.width).toBe("25vw")
      fireEvent.keyDown(panel, {
        key: side === "right" ? "ArrowLeft" : "ArrowRight",
      })
      expect(panel.style.width).toBe("50vw")
    }
  )

  it("restarts at the first valid supplied point when reopened, including during exit", () => {
    const points = [0.5, 0.25, 1]
    render(
      <Drawer draggable snapPoints={points}>
        <DrawerTrigger>Open</DrawerTrigger>
        <DrawerContent>
          <DrawerClose />
        </DrawerContent>
      </Drawer>
    )
    const trigger = screen.getByRole("button", { name: "Open" })
    fireEvent.click(trigger)
    const panel = screen.getByRole("dialog")
    expect(panel.style.height).toBe("50vh")
    fireEvent.keyDown(panel, { key: "ArrowUp" })
    expect(panel.style.height).toBe("100vh")
    fireEvent.click(screen.getByRole("button", { name: "Close" }))
    fireEvent.click(trigger)
    expect(screen.getByRole("dialog").style.height).toBe("50vh")
    expect(points).toEqual([0.5, 0.25, 1])
  })

  it("starts at the first valid value instead of sorting the input", () => {
    render(
      <Drawer defaultOpen snapPoints={[0, NaN, 0.75, 0.25]}>
        <DrawerContent>Body</DrawerContent>
      </Drawer>
    )
    expect(screen.getByRole("dialog").style.height).toBe("75vh")
  })

  it("keeps the active snap on rerender and uses the new first point on reopening", () => {
    const tree = (open: boolean, points: number[]) => (
      <Drawer open={open} draggable snapPoints={points}>
        <DrawerContent>Body</DrawerContent>
      </Drawer>
    )
    const { rerender } = render(tree(true, [0.25, 0.5, 1]))
    const panel = screen.getByRole("dialog")
    fireEvent.keyDown(panel, { key: "ArrowUp" })
    expect(panel.style.height).toBe("50vh")
    rerender(tree(true, [1, 0.25, 0.5]))
    expect(panel.style.height).toBe("50vh")
    rerender(tree(false, [1, 0.25, 0.5]))
    rerender(tree(true, [1, 0.25, 0.5]))
    expect(screen.getByRole("dialog").style.height).toBe("100vh")
  })

  it("freezes the displayed size when closing and resets it on rapid reopening", () => {
    const tree = (open: boolean) => (
      <Drawer open={open} draggable snapPoints={[0.25, 0.5, 1]}>
        <DrawerContent>Body</DrawerContent>
      </Drawer>
    )
    const { rerender } = render(tree(true))
    const panel = screen.getByRole("dialog")
    fireEvent.keyDown(panel, { key: "ArrowUp" })
    vi.spyOn(panel, "getBoundingClientRect").mockReturnValue({
      height: 300,
      width: 800,
    } as DOMRect)
    rerender(tree(false))
    expect(panel.style.height).toBe("300px")
    rerender(tree(true))
    expect(screen.getByRole("dialog").style.height).toBe("25vh")
    expect(panel).not.toHaveAttribute("data-interacted")
  })

  it("does not impose a snap size when all values are invalid", () => {
    render(
      <Drawer defaultOpen snapPoints={[0, -1, 2, NaN]}>
        <DrawerContent>Body</DrawerContent>
      </Drawer>
    )
    expect(screen.getByRole("dialog").style.height).toBe("")
  })

  it("reports a controlled close request without changing open", () => {
    const change = vi.fn()
    const close = vi.fn()
    render(
      <Drawer open onChange={change} onClose={close}>
        <DrawerContent>
          <DrawerClose />
        </DrawerContent>
      </Drawer>
    )
    fireEvent.click(screen.getByRole("button", { name: "Close" }))
    expect(screen.getByRole("dialog")).toBeInTheDocument()
    expect(change).toHaveBeenCalledWith(false, expect.anything())
    expect(close).toHaveBeenCalledWith(change.mock.calls[0][1])
  })

  it.each(["top", "right", "bottom", "left"] as const)(
    "includes the %s directional animation and overlay in compiled styles",
    (side) => {
      const stylesRoot = resolve(process.cwd(), "../styles")
      const require = createRequire(resolve(stylesRoot, "package.json"))
      const sass = require("sass") as {
        compile: (path: string) => { css: string }
      }
      const css = sass.compile(resolve(stylesRoot, "src/trilogy.scss")).css
      expect(css).toContain(`.drawer-content--${side}`)
      expect(css).toContain("--drawer-offscreen:")
      expect(css).toContain("drawer-slide-in")
      expect(css).toContain("drawer-slide-out")
      expect(css).toContain("var(--background-overlay)")
      expect(css).toContain("prefers-reduced-motion")
    }
  )
})
