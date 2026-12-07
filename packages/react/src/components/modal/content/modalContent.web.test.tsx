import { createRequire } from "node:module"
import { resolve } from "node:path"
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Modal } from "../modal.web"
import { ModalTrigger } from "../trigger/modalTrigger.web"
import { ModalContent } from "./modalContent.web"

describe("ModalContent animations", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it("includes the fade, upward motion and reduced-motion override in the compiled stylesheet", () => {
    const stylesRoot = resolve(process.cwd(), "../styles")
    const require = createRequire(resolve(stylesRoot, "package.json"))
    const sass = require("sass") as {
      compile: (path: string) => { css: string }
    }
    const css = sass.compile(resolve(stylesRoot, "src/trilogy.scss")).css

    expect(css).toMatch(
      /\.modal-backdrop\s*\{[^}]*animation:\s*modal-backdrop-enter 250ms ease-out/
    )
    expect(css).toMatch(
      /\.modal-content\s*\{[^}]*animation:\s*modal-content-enter 250ms ease-out/
    )
    expect(css).toMatch(
      /@keyframes modal-backdrop-enter\s*\{\s*from\s*\{\s*opacity:\s*0;/
    )
    expect(css).toMatch(
      /@keyframes modal-content-enter\s*\{\s*from\s*\{[^}]*transform:\s*translateY\(var\(--spacing-lg\)\)/
    )
    expect(css).toMatch(
      /\.modal-overlay\[data-state=closed\] \.modal-backdrop\s*\{[^}]*animation:\s*modal-backdrop-exit 250ms ease-in forwards/
    )
    expect(css).toMatch(
      /\.modal-overlay\[data-state=closed\] \.modal-content\s*\{[^}]*animation:\s*modal-content-exit 250ms ease-in forwards/
    )
    expect(css).toMatch(
      /@keyframes modal-backdrop-exit\s*\{\s*from\s*\{\s*opacity:\s*1;\s*\}\s*to\s*\{\s*opacity:\s*0;/
    )
    expect(css).toMatch(
      /@keyframes modal-content-exit\s*\{\s*from\s*\{[^}]*transform:\s*translateY\(0\);\s*\}\s*to\s*\{[^}]*transform:\s*translateY\(var\(--spacing-lg\)\)/
    )
    expect(css).toMatch(
      /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{\s*\.modal-backdrop,[^{]*\.modal-content\s*\{\s*animation:\s*none;/
    )
  })

  it("retains an inert exit until its timeout and remounts on reopening", () => {
    vi.useFakeTimers()
    render(
      <Modal>
        <ModalTrigger>Open</ModalTrigger>
        <ModalContent>Details</ModalContent>
      </Modal>
    )
    const trigger = screen.getByRole("button", { name: "Open" })
    fireEvent.click(trigger)
    const first = screen.getByRole("dialog")
    expect(first).toHaveClass("modal-content")
    expect(screen.getByRole("button", { name: "Close modal" })).toHaveClass(
      "modal-backdrop"
    )
    fireEvent.keyDown(first, { key: "Escape" })
    expect(screen.queryByRole("dialog")).toBeNull()
    const overlay = first.parentElement!
    expect(overlay).toHaveAttribute("data-state", "closed")
    expect(overlay).toHaveAttribute("inert")
    expect(trigger).toHaveFocus()
    act(() => vi.advanceTimersByTime(250))
    expect(first).not.toBeInTheDocument()
    fireEvent.click(trigger)
    expect(screen.getByRole("dialog")).not.toBe(first)
    fireEvent.click(screen.getByRole("button", { name: "Close modal" }))
    expect(screen.queryByRole("dialog")).toBeNull()
  })

  it("cancels the pending exit when reopened before it completes", () => {
    vi.useFakeTimers()
    render(
      <Modal>
        <ModalTrigger>Open</ModalTrigger>
        <ModalContent>Details</ModalContent>
      </Modal>
    )
    const trigger = screen.getByRole("button", { name: "Open" })
    fireEvent.click(trigger)
    const dialog = screen.getByRole("dialog")
    fireEvent.keyDown(dialog, { key: "Escape" })
    fireEvent.click(trigger)
    expect(screen.getByRole("dialog")).toBe(dialog)
    act(() => vi.advanceTimersByTime(250))
    expect(screen.getByRole("dialog")).toBe(dialog)
  })

  it("cleans up the pending exit timer on unmount", () => {
    vi.useFakeTimers()
    const setTimeoutSpy = vi.spyOn(window, "setTimeout")
    const clearTimeoutSpy = vi.spyOn(window, "clearTimeout")
    const { unmount } = render(
      <Modal>
        <ModalTrigger>Open</ModalTrigger>
        <ModalContent>Details</ModalContent>
      </Modal>
    )
    fireEvent.click(screen.getByRole("button", { name: "Open" }))
    const dialog = screen.getByRole("dialog")
    fireEvent.keyDown(dialog, { key: "Escape" })
    const exitTimerIndex = setTimeoutSpy.mock.calls.findIndex(
      ([, delay]) => delay === 250
    )
    expect(exitTimerIndex).toBeGreaterThanOrEqual(0)
    const exitTimer = setTimeoutSpy.mock.results[exitTimerIndex]?.value
    unmount()
    expect(clearTimeoutSpy).toHaveBeenCalledWith(exitTimer)
    setTimeoutSpy.mockRestore()
    clearTimeoutSpy.mockRestore()
    expect(dialog).not.toBeInTheDocument()
  })

  it("unmounts immediately when reduced motion is enabled", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }))
    render(
      <Modal>
        <ModalTrigger>Open</ModalTrigger>
        <ModalContent>Details</ModalContent>
      </Modal>
    )
    fireEvent.click(screen.getByRole("button", { name: "Open" }))
    const dialog = screen.getByRole("dialog")
    fireEvent.keyDown(dialog, { key: "Escape" })
    expect(dialog).not.toBeInTheDocument()
  })
})
