/// <reference types="node" />

import { createRequire } from "node:module"
import { resolve } from "node:path"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TrilogyContextProvider } from "../../../contexts/trilogyContext"
import { AccordionHeader } from "../header/accordionHeader.web"
import { AccordionItem } from "../item/accordionItem.web"
import { AccordionBody } from "./accordionBody.web"

describe("AccordionBody web", () => {
  it("respects a custom id and connects it to the toggle", () => {
    render(
      <AccordionItem defaultOpen>
        <AccordionHeader>Details</AccordionHeader>
        <AccordionBody id="details-body" testId="body">
          Content
        </AccordionBody>
      </AccordionItem>
    )
    expect(screen.getByTestId("body")).toBeVisible()
    expect(screen.getByRole("button")).toHaveAttribute(
      "aria-controls",
      "details-body"
    )
  })

  it("keeps the body rendered inside a collapse wrapper while the item is closed", () => {
    render(
      <TrilogyContextProvider mangled hash="test">
        <AccordionItem>
          <AccordionHeader>Details</AccordionHeader>
          <AccordionBody testId="body">Content</AccordionBody>
        </AccordionItem>
      </TrilogyContextProvider>
    )
    const body = screen.getByTestId("body")
    expect(body).not.toHaveAttribute("hidden")
    expect(body.parentElement).toHaveClass("accordion-body-collapse_test")
    expect(body).not.toBeVisible()
  })

  it("animates the item content and disables the motion when reduced", () => {
    const stylesRoot = resolve(process.cwd(), "../styles")
    const require = createRequire(resolve(stylesRoot, "package.json"))
    const sass = require("sass") as {
      compile: (path: string) => { css: string }
    }
    const css = sass
      .compile(resolve(stylesRoot, "src/trilogy.scss"))
      .css.replace(/\s+/g, " ")
    expect(css).toContain(
      ".accordion-item::details-content { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 200ms ease, content-visibility 200ms allow-discrete; }"
    )
    expect(css).toContain(
      ".accordion-item[open]::details-content { grid-template-rows: 1fr; }"
    )
    expect(css).toContain(
      ".accordion-body-collapse { min-height: 0; overflow: hidden; }"
    )
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\) \{ \.accordion-item::details-content, \.accordion-header \.icon > \.accordion-expand-icon \{ transition: none; \} \}/
    )
  })
})
