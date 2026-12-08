import { createRef } from "react"
import { TrilogyContextProvider } from "@/contexts/trilogyContext"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  TextColor,
  TextFontWeight,
  TextMarkup,
  TextRole,
  TextSize,
} from "./text.types"
import { Text } from "./text.web"

describe("Text web", () => {
  it("renders default variant without helper overrides", () => {
    render(<Text>Bonjour</Text>)
    const text = screen.getByText("Bonjour")
    expect(text.tagName).toBe("P")
    expect(text).toHaveClass("text")
    expect(text).not.toHaveClass("text--size-base")
    expect(text).not.toHaveClass(
      "font-size-base",
      "text-primary",
      "font-weight-regular"
    )
  })

  it.each([
    [TextSize.xs, "text--size-xs"],
    [TextSize.sm, "text--size-sm"],
    [TextSize.base, "text--size-base"],
    [TextSize.md, "text--size-md"],
    [TextSize.lg, "text--size-lg"],
    [TextSize.xl, "text--size-xl"],
    [TextSize.xxl, "text--size-xxl"],
    [TextSize.xxxl, "text--size-xxxl"],
    [TextSize.xxxxl, "text--size-xxxxl"],
  ])("maps size %s to its variant class", (size, sizeClass) => {
    render(<Text size={size}>Texte</Text>)
    expect(screen.getByText("Texte")).toHaveClass(sizeClass)
  })

  it.each(Object.values(TextColor))(
    "uses the %s text color helper",
    (color) => {
      render(<Text color={color}>Texte</Text>)
      expect(screen.getByText("Texte")).toHaveClass(`text-${color}`)
    }
  )

  it.each(Object.values(TextFontWeight))(
    "uses the %s font-weight helper",
    (fontWeight) => {
      render(<Text fontWeight={fontWeight}>Texte</Text>)
      expect(screen.getByText("Texte")).toHaveClass(`font-weight-${fontWeight}`)
    }
  )

  it("accepts enum values as JSX string literals", () => {
    render(
      <Text size="sm" color="error" fontWeight="bold" markup="span">
        Texte littéral
      </Text>
    )
    expect(screen.getByText("Texte littéral")).toHaveClass(
      "text--size-sm",
      "text-error",
      "font-weight-bold"
    )
    expect(screen.getByText("Texte littéral").tagName).toBe("SPAN")
  })

  it("preserves markup, accessibility, id, class and ref", () => {
    const ref = createRef<HTMLElement>()
    render(
      <Text
        markup={TextMarkup.h2}
        accessibilityLabel="Titre accessible"
        id="titre"
        testId="text"
        className="extra"
        ref={ref}
      >
        Titre
      </Text>
    )
    const text = screen.getByRole("heading", {
      level: 2,
      name: "Titre accessible",
    })
    expect(text).toHaveAttribute("id", "titre")
    expect(text).toHaveClass("extra")
    expect(screen.getByTestId("text")).toBe(text)
    expect(ref.current).toBe(text)
  })

  it("falls back safely for an invalid size and markup", () => {
    render(
      <Text size={99 as unknown as TextSize} markup={"invalid" as TextMarkup}>
        Texte
      </Text>
    )
    expect(screen.getByText("Texte")).toHaveClass("text--size-base")
    expect(screen.getByText("Texte").tagName).toBe("P")
  })

  it("adds explicit overrides and hashes once", () => {
    render(
      <TrilogyContextProvider mangled hash="test">
        <Text
          size={TextSize.xxl}
          color={TextColor.error}
          fontWeight={TextFontWeight.bold}
          className="extra"
        >
          Texte
        </Text>
      </TrilogyContextProvider>
    )
    expect(screen.getByText("Texte")).toHaveClass(
      "text_test",
      "text--size-xxl_test",
      "text-error_test",
      "font-weight-bold_test",
      "extra_test"
    )
  })

  it("has no role by default", () => {
    render(<Text>Texte</Text>)
    expect(screen.getByText("Texte")).not.toHaveAttribute("role")
  })

  it.each(Object.values(TextRole))(
    "announces itself with the %s role",
    (role) => {
      render(<Text role={role}>Texte</Text>)
      expect(screen.getByRole(role)).toHaveTextContent("Texte")
    }
  )

  it("accepts a role as a JSX string literal", () => {
    render(<Text role="alert">Texte</Text>)
    expect(screen.getByRole("alert")).toBeInTheDocument()
  })

  it("forwards a custom inline style", () => {
    render(<Text style={{ color: "red" }}>Styled text</Text>)
    expect(screen.getByText("Styled text")).toHaveStyle({
      color: "rgb(255, 0, 0)",
    })
  })

  it("applies the base modifier only when explicitly requested", () => {
    render(<Text size={TextSize.base}>Base explicite</Text>)
    expect(screen.getByText("Base explicite")).toHaveClass("text--size-base")
  })
})
