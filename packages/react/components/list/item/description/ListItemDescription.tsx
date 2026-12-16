import { forwardRef } from "react"
import { ListItemDescriptionProps, ListItemDescriptionRef } from "@/components/list/item/description/ListItemDescriptionProps"
import clsx from "clsx"
import { hashClass } from "@/helpers/hashClassesHelpers"
import { useTrilogyContext } from "@/context/TrilogyContext"
import { ComponentName } from "@/components/enumsComponentsName"

/**
 * ListItemDescription Component
 * Description content of a list item (`dd` element on Web).
 * @param children {ReactNode} Description content. Native: a string or a number is rendered as text.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param testId {string} Test id (`data-testid`)
 * @param className {string} Additional CSS classes
 */
const ListItemDescription = forwardRef<ListItemDescriptionRef, ListItemDescriptionProps>(({
  children,
  className,
  testId,
  ...others
}, ref): JSX.Element => {
  const { styled } = useTrilogyContext()

  return <dd ref={ref} className={hashClass(styled, clsx(className))} data-testid={testId} {...others}>{children}</dd>
})

ListItemDescription.displayName = ComponentName.ListItemDescription
export default ListItemDescription
