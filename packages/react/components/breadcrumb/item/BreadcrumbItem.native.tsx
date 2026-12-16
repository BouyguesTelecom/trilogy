import { ComponentName } from '@/components/enumsComponentsName'
import { Text } from '@/components/text'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { TypographyBold } from '@/objects/Typography/TypographyBold'
import { forwardRef } from 'react'
import { Linking, StyleSheet, TouchableOpacity } from 'react-native'
import { BreadcrumbItemNativeRef, BreadcrumbItemProps } from '@/components/breadcrumb/item/BreadcrumbItemProps'

/**
 * BreadcrumbItem Component
 * Single step of a Breadcrumb, rendered as a link or as plain text when active.
 * @param children {string} Item text
 * @param active {boolean} Marks the current page (Web: `aria-current="page"` and plain text instead of a link, except with `routerLink`; Native: no underline)
 * @param to {string} Url (Web: passed to `routerLink`, only used together with it; Native: opened with `Linking.openURL` on press)
 * @param onClick {(e?: OnClickEvent) => void} Called when the item is clicked or pressed. On Native it is called after `to` is opened
 * @param accessibilityLabel {string} Accessibility label (Web: `aria-label` of the link, not applied when `active` or with `routerLink`)
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param href {string} Url rendered as a native `<a>` link, used when `routerLink` and `to` are not both set
 * @param routerLink {ElementType} Custom router link component, used together with `to`
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes (applied to the link)
 */
const BreadcrumbItem = forwardRef<BreadcrumbItemNativeRef, BreadcrumbItemProps>(
  ({ children, active, to, testId, onClick, ...others }, ref): JSX.Element => {
    const { textStyle } = StyleSheet.create({
      textStyle: {
        color: getColorStyle(TrilogyColor.FONT),
        textDecorationLine: !active ? 'underline' : 'none',
        textDecorationStyle: 'solid',
      },
    })

    return (
      <TouchableOpacity
        ref={ref}
        testID={testId}
        onPress={(e) => {
          if (to) Linking.openURL(to)
          if (onClick) onClick(e)
        }}
        {...others}
      >
        <Text typo={TypographyBold.TEXT_WEIGHT_MEDIUM} style={{ ...textStyle }}>
          {children}
        </Text>
      </TouchableOpacity>
    )
  },
)

BreadcrumbItem.displayName = ComponentName.BreadcrumbItem

export default BreadcrumbItem
