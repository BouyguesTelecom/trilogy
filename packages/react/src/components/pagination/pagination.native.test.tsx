import { useState } from "react"
import { fireEvent, render, screen } from "@testing-library/react-native"
import { View } from "react-native"

import { Pagination } from "./pagination.native"

it("renders the controls, forwards common props and hides the ellipsis", async () => {
  await render(
    <Pagination
      pageCount={20}
      testId="pager"
      id="nav"
      style={{ opacity: 0.5 }}
    />
  )
  const pager = screen.getByTestId("pager")
  expect(pager.props.nativeID).toBe("nav")
  expect(pager.props.accessibilityLabel).toBe("Pagination")
  expect(pager).toHaveStyle({ opacity: 0.5 })
  expect(screen.getByLabelText("Page 1")).toBeTruthy()
  expect(screen.getByLabelText("Page 4")).toBeTruthy()
  expect(screen.queryByLabelText("Page 5")).toBeNull()
  expect(screen.getByText("…", { includeHiddenElements: true })).toBeTruthy()
})

it("renders nothing without pages", async () => {
  await render(<Pagination pageCount={0} testId="pager" />)
  expect(screen.queryByTestId("pager")).toBeNull()
})

it("marks the current page and disables previous on the first page", async () => {
  await render(<Pagination pageCount={20} />)
  expect(screen.getByLabelText("Page 1").props.accessibilityState).toEqual(
    expect.objectContaining({ selected: true })
  )
  expect(
    screen.getByLabelText("Previous page").props.accessibilityState
  ).toEqual(expect.objectContaining({ disabled: true }))
  expect(screen.getByLabelText("Next page").props.accessibilityState).toEqual(
    expect.objectContaining({ disabled: false })
  )
})

it("disables next on the last page", async () => {
  await render(<Pagination pageCount={20} defaultPage={20} />)
  expect(screen.getByLabelText("Next page").props.accessibilityState).toEqual(
    expect.objectContaining({ disabled: true })
  )
  expect(screen.getByLabelText("Page 17")).toBeTruthy()
})

it("moves in uncontrolled mode and reports changes", async () => {
  const change = jest.fn()
  await render(
    <Pagination pageCount={20} defaultPage={10} onPageChange={change} />
  )
  await fireEvent.press(screen.getByLabelText("Next page"))
  expect(change).toHaveBeenLastCalledWith(11, expect.anything())
  expect(screen.getByLabelText("Page 11").props.accessibilityState).toEqual(
    expect.objectContaining({ selected: true })
  )
  await fireEvent.press(screen.getByLabelText("Previous page"))
  expect(change).toHaveBeenLastCalledWith(10, expect.anything())
  await fireEvent.press(screen.getByLabelText("Page 9"))
  expect(change).toHaveBeenLastCalledWith(9, expect.anything())
})

it("does not report a press on the current page", async () => {
  const change = jest.fn()
  await render(
    <Pagination pageCount={5} defaultPage={2} onPageChange={change} />
  )
  await fireEvent.press(screen.getByLabelText("Page 2"))
  expect(change).not.toHaveBeenCalled()
})

it("stays on the controlled page until it changes", async () => {
  const change = jest.fn()
  const { rerender } = await render(
    <Pagination pageCount={20} page={5} onPageChange={change} />
  )
  await fireEvent.press(screen.getByLabelText("Next page"))
  expect(change).toHaveBeenCalledWith(6, expect.anything())
  expect(screen.getByLabelText("Page 5").props.accessibilityState).toEqual(
    expect.objectContaining({ selected: true })
  )
  await rerender(<Pagination pageCount={20} page={6} onPageChange={change} />)
  expect(screen.getByLabelText("Page 6").props.accessibilityState).toEqual(
    expect.objectContaining({ selected: true })
  )
})

it("keeps the first and last pages visible on demand", async () => {
  await render(
    <Pagination pageCount={20} defaultPage={10} showFirst showLast />
  )
  expect(screen.getByLabelText("Page 1")).toBeTruthy()
  expect(screen.getByLabelText("Page 20")).toBeTruthy()
  await fireEvent.press(screen.getByLabelText("Page 20"))
  expect(screen.getByLabelText("Page 20").props.accessibilityState).toEqual(
    expect.objectContaining({ selected: true })
  )
})

it("hides the first and last pages by default", async () => {
  await render(<Pagination pageCount={20} defaultPage={10} />)
  expect(screen.queryByLabelText("Page 1")).toBeNull()
  expect(screen.queryByLabelText("Page 20")).toBeNull()
})

it("shows < and > by default", async () => {
  await render(<Pagination pageCount={20} defaultPage={10} />)
  expect(screen.getByText("<")).toBeTruthy()
  expect(screen.getByText(">")).toBeTruthy()
})

it("replaces the default content, wrapping text", async () => {
  await render(
    <Pagination
      pageCount={20}
      defaultPage={10}
      previousContent="Previous"
      nextContent={<View testID="next-icon" />}
    />
  )
  expect(screen.getByText("Previous")).toBeTruthy()
  expect(screen.getByTestId("next-icon")).toBeTruthy()
  expect(screen.queryByText("<")).toBeNull()
  expect(screen.queryByText(">")).toBeNull()
})

it("works with a parent state", async () => {
  const Parent = () => {
    const [page, setPage] = useState(1)
    return <Pagination pageCount={20} page={page} onPageChange={setPage} />
  }
  await render(<Parent />)
  await fireEvent.press(screen.getByLabelText("Page 3"))
  expect(screen.getByLabelText("Page 3").props.accessibilityState).toEqual(
    expect.objectContaining({ selected: true })
  )
})

it("accepts custom labels", async () => {
  await render(
    <Pagination
      pageCount={5}
      label="Résultats"
      previousLabel="Précédent"
      nextLabel="Suivant"
      pageLabel={(value) => `Aller à ${value}`}
      testId="pager"
    />
  )
  expect(screen.getByTestId("pager").props.accessibilityLabel).toBe("Résultats")
  expect(screen.getByLabelText("Précédent")).toBeTruthy()
  expect(screen.getByLabelText("Suivant")).toBeTruthy()
  expect(screen.getByLabelText("Aller à 3")).toBeTruthy()
})
