import { fireEvent, render, screen } from "@testing-library/react-native"

import { Textarea } from "./textarea.native"

it("renders a labelled multiline field and counts changes", async () => {
  const onChange = jest.fn()
  await render(
    <Textarea
      label="Message"
      sample="Example"
      help="Help"
      rows={3}
      maxLength={150}
      onChange={onChange}
    />
  )
  const field = screen.getByLabelText("Message")
  expect(field.props.multiline).toBe(true)
  expect(field.props.numberOfLines).toBe(3)
  expect(field.props.maxLength).toBe(150)
  expect(field.props.accessibilityHint).toBe("Example Help")
  expect(
    screen.getByText("0/150", { includeHiddenElements: true })
  ).toBeTruthy()
  await fireEvent(field, "change", { nativeEvent: { text: "Hello\nworld" } })
  expect(
    screen.getByText("11/150", { includeHiddenElements: true })
  ).toBeTruthy()
  expect(onChange).toHaveBeenCalledWith("Hello\nworld", expect.anything())
})

it("tracks controlled values, disabled state and hides the counter without a limit", async () => {
  const { rerender } = await render(
    <Textarea accessibilityLabel="Message" value="abc" maxLength={5} disabled />
  )
  expect(screen.getByText("3/5", { includeHiddenElements: true })).toBeTruthy()
  expect(screen.getByLabelText("Message").props.editable).toBe(false)
  await rerender(
    <Textarea accessibilityLabel="Message" value="abcd" readOnly />
  )
  expect(screen.queryByText("3/5", { includeHiddenElements: true })).toBeNull()
  expect(screen.getByLabelText("Message").props.editable).toBe(false)
})

it("can receive and lose focus", async () => {
  const onFocus = jest.fn()
  const onBlur = jest.fn()
  await render(
    <Textarea accessibilityLabel="Message" onFocus={onFocus} onBlur={onBlur} />
  )
  const field = screen.getByLabelText("Message")
  await fireEvent(field, "focus")
  expect(onFocus).toHaveBeenCalledTimes(1)
  await fireEvent(field, "blur")
  expect(onBlur).toHaveBeenCalledTimes(1)
})
