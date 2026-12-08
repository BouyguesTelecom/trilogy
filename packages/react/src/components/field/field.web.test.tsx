import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { Switch } from "../switch/switch.web"
import { FieldContent } from "./content/fieldContent.web"
import { FieldDescription } from "./description/fieldDescription.web"
import { FieldError } from "./error/fieldError.web"
import { Field } from "./field.web"
import { FieldGroup } from "./group/fieldGroup.web"
import { FieldLabel } from "./label/fieldLabel.web"
import { FieldLegend } from "./legend/fieldLegend.web"
import { FieldSet } from "./set/fieldSet.web"

describe("Field web", () => {
  describe("Field", () => {
    it("is a vertical column by default", () => {
      render(<Field testId="field" />)
      const field = screen.getByTestId("field")
      expect(field.tagName).toBe("DIV")
      expect(field).toHaveClass("field", "field--vertical")
    })

    it("can be horizontal", () => {
      render(<Field testId="field" orientation="horizontal" />)
      expect(screen.getByTestId("field")).toHaveClass("field--horizontal")
    })

    it("has nothing aligned or distributed by default", () => {
      render(<Field testId="field" orientation="horizontal" />)
      expect(screen.getByTestId("field").className).not.toMatch(
        /align-items|justify-content/
      )
    })

    it.each(["center", "flex-start", "flex-end", "stretch"] as const)(
      "aligns its parts with alignItems %s",
      (value) => {
        render(<Field testId="field" alignItems={value} />)
        expect(screen.getByTestId("field")).toHaveClass(
          `field--align-items-${value}`
        )
      }
    )

    it.each([
      "center",
      "flex-start",
      "flex-end",
      "space-between",
      "space-around",
    ] as const)("distributes its parts with justifyContent %s", (value) => {
      render(<Field testId="field" justifyContent={value} />)
      expect(screen.getByTestId("field")).toHaveClass(
        `field--justify-content-${value}`
      )
    })

    it("ignores an invalid alignItems or justifyContent", () => {
      render(
        <Field
          testId="field"
          alignItems={"left" as unknown as "center"}
          justifyContent={"left" as unknown as "center"}
        />
      )
      expect(screen.getByTestId("field").className).not.toMatch(
        /align-items|justify-content/
      )
    })

    it("falls back to vertical for an invalid orientation", () => {
      render(
        <Field
          testId="field"
          orientation={"diagonal" as unknown as "vertical"}
        />
      )
      expect(screen.getByTestId("field")).toHaveClass("field--vertical")
    })

    it("forwards the ref, the identifier and the class name", () => {
      const ref = createRef<HTMLDivElement>()
      render(<Field ref={ref} id="own" testId="field" className="custom" />)
      expect(ref.current).toBe(screen.getByTestId("field"))
      expect(ref.current).toHaveAttribute("id", "own")
      expect(ref.current).toHaveClass("custom")
    })
  })

  describe("parts", () => {
    it("renders a content, a group, a description and an error", () => {
      render(
        <FieldGroup testId="group">
          <Field>
            <FieldContent testId="content">
              <FieldDescription testId="description">Help</FieldDescription>
              <FieldError testId="error">Wrong</FieldError>
            </FieldContent>
          </Field>
        </FieldGroup>
      )
      expect(screen.getByTestId("group")).toHaveClass("field-group")
      expect(screen.getByTestId("content")).toHaveClass("field-content")
      expect(screen.getByTestId("description").tagName).toBe("P")
      expect(screen.getByTestId("description")).toHaveClass("field-description")
      expect(screen.getByTestId("error")).toHaveClass("field-error")
    })

    it("writes a description as a smaller Text in the secondary color", () => {
      render(<FieldDescription testId="description">Help</FieldDescription>)
      expect(screen.getByTestId("description")).toHaveClass(
        "text",
        "text--size-sm",
        "text-secondary"
      )
    })

    it("writes an error as a smaller Text in the error color", () => {
      render(<FieldError testId="error">Wrong</FieldError>)
      expect(screen.getByTestId("error")).toHaveClass(
        "text",
        "text--size-sm",
        "text-error"
      )
    })

    it("announces an error with the alert role", () => {
      render(<FieldError>Wrong</FieldError>)
      expect(screen.getByRole("alert")).toHaveTextContent("Wrong")
    })

    it("can render another element with markup", () => {
      render(
        <>
          <FieldDescription markup="span" testId="description">
            Help
          </FieldDescription>
          <FieldError markup="div" testId="error">
            Wrong
          </FieldError>
        </>
      )
      expect(screen.getByTestId("description").tagName).toBe("SPAN")
      expect(screen.getByTestId("error").tagName).toBe("DIV")
      expect(screen.getByRole("alert")).toBe(screen.getByTestId("error"))
    })

    it("forwards the ref of each part", () => {
      const content = createRef<HTMLDivElement>()
      const description = createRef<HTMLParagraphElement>()
      const error = createRef<HTMLParagraphElement>()
      const group = createRef<HTMLDivElement>()
      render(
        <FieldGroup ref={group}>
          <FieldContent ref={content}>
            <FieldDescription ref={description}>Help</FieldDescription>
            <FieldError ref={error}>Wrong</FieldError>
          </FieldContent>
        </FieldGroup>
      )
      expect(content.current?.tagName).toBe("DIV")
      expect(description.current?.tagName).toBe("P")
      expect(error.current?.tagName).toBe("P")
      expect(group.current?.tagName).toBe("DIV")
    })
  })

  describe("FieldLabel", () => {
    it("is a bold Label linked to a control with htmlFor", async () => {
      const user = userEvent.setup()
      render(
        <>
          <FieldLabel htmlFor="name" testId="label">
            Name
          </FieldLabel>
          <input id="name" />
        </>
      )
      const label = screen.getByTestId("label")
      expect(label.tagName).toBe("LABEL")
      expect(label).toHaveClass("label", "field-label")
      expect(label).not.toHaveClass("label--size-base")
      await user.click(label)
      expect(screen.getByLabelText("Name")).toHaveFocus()
    })

    it("takes the size of a label and forwards the ref", () => {
      const ref = createRef<HTMLLabelElement>()
      render(
        <FieldLabel ref={ref} size="lg" testId="label">
          Name
        </FieldLabel>
      )
      expect(screen.getByTestId("label")).toHaveClass("label--size-lg")
      expect(ref.current?.tagName).toBe("LABEL")
    })
  })

  describe("FieldSet and FieldLegend", () => {
    it("is a fieldset named by its legend", () => {
      render(
        <FieldSet testId="set">
          <FieldLegend testId="legend">Notifications</FieldLegend>
          <Field />
        </FieldSet>
      )
      expect(screen.getByTestId("set").tagName).toBe("FIELDSET")
      expect(screen.getByTestId("set")).toHaveClass("field-set")
      expect(screen.getByTestId("legend").tagName).toBe("LEGEND")
      expect(screen.getByTestId("legend")).toHaveClass("field-legend")
      expect(
        screen.getByRole("group", { name: "Notifications" })
      ).toBeInTheDocument()
    })

    it("can be named without a legend", () => {
      render(<FieldSet accessibilityLabel="Notifications" />)
      expect(
        screen.getByRole("group", { name: "Notifications" })
      ).toBeInTheDocument()
    })

    it("forwards the ref of the set and the legend", () => {
      const set = createRef<HTMLFieldSetElement>()
      const legend = createRef<HTMLLegendElement>()
      render(
        <FieldSet ref={set}>
          <FieldLegend ref={legend}>Notifications</FieldLegend>
        </FieldSet>
      )
      expect(set.current?.tagName).toBe("FIELDSET")
      expect(legend.current?.tagName).toBe("LEGEND")
    })
  })

  describe("with a Switch", () => {
    const renderExample = () =>
      render(
        <Field orientation="horizontal" testId="field">
          <FieldContent>
            <FieldLabel htmlFor="switch-focus-mode">
              Share across devices
            </FieldLabel>
            <FieldDescription>
              Focus is shared across devices, and turns off when you leave the
              app.
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-focus-mode" />
        </Field>
      )

    it("puts the content before the control, in a row", () => {
      renderExample()
      const field = screen.getByTestId("field")
      expect(field).toHaveClass("field--horizontal")
      expect(field.firstElementChild).toHaveClass("field-content")
      expect(field.lastElementChild).toHaveClass("switch")
    })

    it("names the switch by the label", () => {
      renderExample()
      expect(
        screen.getByRole("switch", { name: "Share across devices" })
      ).toHaveAttribute("id", "switch-focus-mode")
    })

    it("turns the switch on when the label is clicked", async () => {
      const user = userEvent.setup()
      renderExample()
      await user.click(screen.getByText("Share across devices"))
      expect(screen.getByRole("switch")).toBeChecked()
    })
  })
})
