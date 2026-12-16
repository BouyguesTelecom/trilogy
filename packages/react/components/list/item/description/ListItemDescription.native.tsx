import { forwardRef } from "react"
import { Text } from "@/components/text"
import { View } from "@/components/view"
import { ListItemDescriptionNativeRef, ListItemDescriptionProps } from "@/components/list/item/description/ListItemDescriptionProps"
import { ComponentName } from "@/components/enumsComponentsName"

/**
 * ListItemDescription Component
 * Description content of a list item (`dd` element on Web).
 * @param children {ReactNode} Description content. Native: a string or a number is rendered as text.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param testId {string} Test id (`data-testid`)
 * @param className {string} Additional CSS classes
 */
const ListItemDescription = forwardRef<ListItemDescriptionNativeRef, ListItemDescriptionProps>(({
  children,
}, ref): JSX.Element => {
  if (["string", "number"].includes(typeof children)) {
    return <Text>{children}</Text>
  }

  return <View ref={ref}>{children}</View>
})

ListItemDescription.displayName = ComponentName.ListItemDescription

export default ListItemDescription
