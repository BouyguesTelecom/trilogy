import { ComponentName } from '@/components/enumsComponentsName'
import { Icon } from '@/components/icon'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { forwardRef, useState } from 'react'
import { Linking, Text, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { LinkNativeRef, LinkPropsNative } from '@/components/link/LinkProps'

/**
 * Link Component
 * Clickable text link that can open a URL, navigate through a router link or call a handler, with an optional icon.
 * @param children {ReactNode} Link content. Native: only a string child is styled, any other child is rendered as is without icon, accessibility label or extra props.
 * @param to {string} Destination. Web: route given to `routerLink`, not used without it. Native: URL opened with `Linking.openURL` on press.
 * @param iconName {IconName | IconNameValues} Icon displayed after the content. Web: not rendered when `routerLink` and `to` are set.
 * @param inverted {boolean} Inverted link color
 * @param role {AriaRole | Role} Accessibility role. Web: `AriaRole`. Native: `Role`.
 * @param inline {boolean} Declared by the Link interface but not read by Link: no effect.
 * @param onClick {(e?: OnClickEvent) => void} Called on click (press on Native)
 * @param accessibilityLabel {string} Accessibility label (`aria-label` on Web)
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute. Native: only applied when `children` is a string.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param href {string} Link URL. Not used when `routerLink` and `to` are set.
 * @param routerLink {ElementType} Custom router link component, rendered when `to` is also set
 * @param blank {boolean} Opens the link in a new tab (`target="_blank"`)
 * @param small {boolean} Small link
 * @param title {string} Title attribute. Not used when `routerLink` and `to` are set.
 * @param rel {string} Rel attribute
 * @param className {string} Additional CSS classes
 */
const Link = forwardRef<LinkNativeRef, LinkPropsNative>(
  ({ children, to, onClick, testId, accessibilityLabel, iconName, inverted, ...others }, ref): JSX.Element => {
    const [pressedLink, setPressedLink] = useState(false)

    const styles = memoStyles({
      link: {
        color: getColorStyle(
          (pressedLink && TrilogyColor.MAIN_FADE) || (inverted && TrilogyColor.BACKGROUND) || TrilogyColor.MAIN,
        ),
        fontSize: 14,
        textDecorationStyle: 'solid',
        textDecorationLine: 'underline',
      },
      iconView: {
        flexDirection: 'row',
        alignItems: 'center',
      },
      icon: {
        marginLeft: 4,
      },
    })

    return (
      <>
        {children && typeof children.valueOf() === 'string' ? (
          <Text
            ref={ref}
            testID={testId}
            suppressHighlighting={true}
            onPressIn={() => setPressedLink(true)}
            onPressOut={() => setPressedLink(false)}
            onPress={(e) => {
              if (to) {
                Linking.openURL(to || '')
              }
              if (onClick) {
                onClick(e)
              }
            }}
          >
            {iconName ? (
              <View style={styles.iconView}>
                <Text accessibilityLabel={accessibilityLabel} style={[styles.link]} {...others}>
                  {children}
                </Text>
                <View style={styles.icon}>
                  <Icon color={TrilogyColor.MAIN} name={iconName} size='small' />
                </View>
              </View>
            ) : (
              <Text accessibilityLabel={accessibilityLabel} style={[styles.link]} {...others}>
                {children}
              </Text>
            )}
          </Text>
        ) : (
          <Text
            testID={testId}
            suppressHighlighting={true}
            onPressIn={() => setPressedLink(true)}
            onPressOut={() => setPressedLink(false)}
            onPress={(e) => {
              if (to) {
                Linking.openURL(to || '')
              }
              if (onClick) {
                onClick(e)
              }
            }}
          >
            {children}
          </Text>
        )}
      </>
    )
  },
)

Link.displayName = ComponentName.Link

export default Link
