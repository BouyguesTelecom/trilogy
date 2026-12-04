import { render, screen } from "@testing-library/react-native"
import { processColor, Text, type TextStyle } from "react-native"

import { theme } from "../../constants/theme"
import { Switch } from "../switch/switch.native"
import { FieldContent } from "./content/fieldContent.native"
import { FieldDescription } from "./description/fieldDescription.native"
import { FieldError } from "./error/fieldError.native"
import { Field } from "./field.native"
import { FieldGroup } from "./group/fieldGroup.native"
import { FieldLabel } from "./label/fieldLabel.native"
import { FieldLegend } from "./legend/fieldLegend.native"
import { FieldSet } from "./set/fieldSet.native"

const light = theme.colors.light
const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))
const color = (node: { props: { style?: unknown } }) =>
  processColor(flatten(node).color as string)

describe("Field native", () => {
  describe("Field", () => {
    it("stacks its parts by default", async () => {
      await render(<Field testId="field" />)
      const style = flatten(screen.getByTestId("field"))
      expect(style.flexDirection).toBeUndefined()
      expect(style.gap).toBe(theme.spacings.spacingXs)
    })

    it("puts its parts in a row, with nothing aligned, when horizontal", async () => {
      await render(<Field testId="field" orientation="horizontal" />)
      const style = flatten(screen.getByTestId("field"))
      expect(style.flexDirection).toBe("row")
      expect(style.alignItems).toBeUndefined()
      expect(style.justifyContent).toBeUndefined()
      expect(style.gap).toBe(theme.spacings.spacingMd)
    })

    it.each([
      ["center", "center"],
      ["flex-start", "flex-start"],
      ["flex-end", "flex-end"],
      ["stretch", "stretch"],
    ] as const)(
      "aligns its parts with alignItems %s",
      async (value, expected) => {
        await render(
          <Field testId="field" orientation="horizontal" alignItems={value} />
        )
        expect(flatten(screen.getByTestId("field")).alignItems).toBe(expected)
      }
    )

    it.each([
      "center",
      "flex-start",
      "flex-end",
      "space-between",
      "space-around",
    ] as const)(
      "distributes its parts with justifyContent %s",
      async (value) => {
        await render(
          <Field
            testId="field"
            orientation="horizontal"
            justifyContent={value}
          />
        )
        expect(flatten(screen.getByTestId("field")).justifyContent).toBe(value)
      }
    )

    it("falls back to vertical for an invalid orientation", async () => {
      await render(
        <Field
          testId="field"
          orientation={"diagonal" as unknown as "vertical"}
        />
      )
      expect(flatten(screen.getByTestId("field")).flexDirection).toBeUndefined()
    })

    it("applies a caller-provided style last", async () => {
      await render(<Field testId="field" style={{ gap: 40 }} />)
      expect(flatten(screen.getByTestId("field")).gap).toBe(40)
    })
  })

  describe("parts", () => {
    it("lets the content shrink to wrap its text, without taking the free width", async () => {
      await render(<FieldContent testId="content" />)
      const style = flatten(screen.getByTestId("content"))
      expect(style.flex).toBeUndefined()
      expect(style.flexShrink).toBe(1)
      expect(style.gap).toBe(theme.spacings.spacingXxs)
    })

    it("spaces the fields of a group", async () => {
      await render(<FieldGroup testId="group" />)
      expect(flatten(screen.getByTestId("group")).gap).toBe(
        theme.spacings.spacingLg
      )
    })

    it("writes a description in the secondary color, smaller", async () => {
      await render(
        <FieldDescription testId="description">Help</FieldDescription>
      )
      expect(screen.getByText("Help")).toBeTruthy()
      expect(color(screen.getByTestId("description"))).toBe(
        processColor(light.colorSecondary)
      )
      expect(flatten(screen.getByTestId("description")).fontSize).toBe(
        theme.fonts.fontSizeSm
      )
    })

    it("writes an error in the error color, with the alert role", async () => {
      await render(<FieldError testId="error">Wrong</FieldError>)
      expect(screen.getByTestId("error").props.role).toBe("alert")
      expect(color(screen.getByTestId("error"))).toBe(
        processColor(light.colorError)
      )
    })
  })

  describe("FieldLabel", () => {
    it("is a bold label of size base", async () => {
      await render(<FieldLabel testId="label">Name</FieldLabel>)
      expect(screen.getByTestId("label")).toHaveStyle({
        fontSize: theme.fonts.fontSizeBase,
        fontWeight: String(
          theme.fonts.fontWeightBold
        ) as TextStyle["fontWeight"],
      })
    })

    it("takes the size of a label and ignores htmlFor", async () => {
      await render(
        <FieldLabel testId="label" size="lg" htmlFor="name">
          Name
        </FieldLabel>
      )
      expect(screen.getByTestId("label")).toHaveStyle({
        fontSize: theme.fonts.fontSizeLg,
      })
    })
  })

  describe("FieldSet and FieldLegend", () => {
    it("is a group with its legend, bold", async () => {
      await render(
        <FieldSet testId="set" accessibilityLabel="Notifications">
          <FieldLegend testId="legend">Notifications</FieldLegend>
        </FieldSet>
      )
      expect(screen.getByTestId("set").props.role).toBe("group")
      expect(screen.getByLabelText("Notifications")).toBeTruthy()
      expect(screen.getByTestId("legend")).toHaveStyle({
        fontWeight: String(
          theme.fonts.fontWeightBold
        ) as TextStyle["fontWeight"],
      })
      expect(flatten(screen.getByTestId("set")).gap).toBe(
        theme.spacings.spacingMd
      )
    })
  })

  describe("with a Switch", () => {
    it("puts the content before the switch, in a row", async () => {
      await render(
        <Field testId="field" orientation="horizontal">
          <FieldContent testId="content">
            <FieldLabel htmlFor="switch-focus-mode">
              Share across devices
            </FieldLabel>
            <FieldDescription>Focus is shared.</FieldDescription>
          </FieldContent>
          <Switch testId="switch" id="switch-focus-mode" />
        </Field>
      )
      const ids = screen
        .getByTestId("field")
        .children.map(
          (child) => (child as { props: { testID?: string } }).props.testID
        )
      expect(ids).toEqual(["content", "switch"])
      expect(screen.getByText("Share across devices")).toBeTruthy()
      expect(screen.getByText("Focus is shared.")).toBeTruthy()
    })
  })

  describe("plain children", () => {
    it("keeps any element in a field", async () => {
      await render(
        <Field>
          <Text>Own</Text>
        </Field>
      )
      expect(screen.getByText("Own")).toBeTruthy()
    })
  })
})
