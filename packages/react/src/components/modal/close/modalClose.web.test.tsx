import { createRequire } from "node:module"
import { resolve } from "node:path"
import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it, vi } from "vitest"

import { Modal } from "../modal.web"
import { ModalClose } from "./modalClose.web"

it("requests closing from its accessible button", () => {
  const onChange = vi.fn()
  render(
    <Modal defaultOpen onChange={onChange}>
      <ModalClose />
    </Modal>
  )
  const button = screen.getByRole("button", { name: "Close" })
  expect(button).toHaveClass("modal-close")
  expect(button.querySelector(".modal-close-icon")).toHaveAttribute(
    "aria-hidden",
    "true"
  )
  fireEvent.click(button)
  expect(onChange).toHaveBeenCalledWith(false, expect.anything())
})

it("keeps visible text as the accessible name and honors style overrides", () => {
  render(
    <Modal defaultOpen>
      <ModalClose id="close" style={{ opacity: 0.5 }}>
        Fermer
      </ModalClose>
    </Modal>
  )
  expect(screen.getByRole("button", { name: "Fermer" })).toHaveAttribute(
    "id",
    "close"
  )
  expect(screen.getByRole("button", { name: "Fermer" })).toHaveStyle({
    opacity: "0.5",
  })
})

it("uses the XXL token for the default icon in the compiled stylesheet", () => {
  const stylesRoot = resolve(process.cwd(), "../styles")
  const require = createRequire(resolve(stylesRoot, "package.json"))
  const sass = require("sass") as { compile: (path: string) => { css: string } }
  const css = sass.compile(resolve(stylesRoot, "src/trilogy.scss")).css
  expect(css).toMatch(
    /\.modal-close-icon\s*\{[^}]*font-size:\s*var\(--font-size-xxl\)/
  )
  expect(css).toMatch(
    /\.modal-backdrop\s*\{[^}]*background:\s*var\(--background-overlay\)/
  )
  expect(css).toMatch(/--background-overlay:\s*rgba\(0,\s*0,\s*0,\s*0\.5\)/)
})
