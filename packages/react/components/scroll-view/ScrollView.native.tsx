import { ComponentName } from '@/components/enumsComponentsName'
import { isAndroid, isIOS } from '@/helpers/device.native'
import { getColorStyle } from '@/objects/facets/Color'
import { ScrollDirectionEnum } from '@/objects/facets/ScrollDirection'
import { forwardRef, useCallback, useState } from 'react'
import { RefreshControl, ScrollView as ScrollViewNative, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { ScrollViewNativeRef, ScrollViewProps } from '@/components/scroll-view/ScrollViewProps'

/**
 * ScrollView Component
 * Scrollable container, vertical by default or horizontal.
 * @param children {ReactNode} Scrollable content
 * @param scrollDirection {ScrollDirectionEnum | ScrollDirectionEnumValues} Scroll direction (VERTICAL|HORIZONTAL)
 * @param id {string} Id set on the root element on Web, used as `testID` of the scroll view on Native
 * @param className {string} No effect: declared in the props but not read by the Web or Native component
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param testId {string} Test id set as `data-testid` on the root element
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param footer {ReactNode} Footer fixed at the bottom of the scroll view
 * @param bounce {boolean} Enables the bounce effect when scrolling past the content (iOS and Android)
 * @param centerContent {boolean} Centers the content vertically in the scroll view
 * @param refresh {boolean} Enables pull-to-refresh
 * @param refreshControlColor {TrilogyColor | TrilogyColorValues} Color of the refresh indicator
 * @param onRefresh {() => void} Called when the user triggers a pull-to-refresh; the indicator stops after 2 seconds
 */
const ScrollView = forwardRef<ScrollViewNativeRef, ScrollViewProps>(
  (
    {
      children,
      footer,
      bounce,
      centerContent,
      refresh,
      onRefresh,
      refreshControlColor,
      id,
      scrollDirection,
      ...others
    },
    ref,
  ): JSX.Element => {
    const [refreshing, setRefreshing] = useState(false)

    const wait = (timeout: number) => {
      return new Promise((resolve) => setTimeout(resolve, timeout))
    }

    const onRefreshing = useCallback(() => {
      setRefreshing(true)
      wait(2000).then(() => setRefreshing(false))
    }, [])

    const styles = memoStyles({
      stickyContent: {
        flexGrow: 1,
        justifyContent: 'space-between',
        flexDirection: 'column',
      },
    })

    if (footer) {
      return (
        <ScrollViewNative
          horizontal={scrollDirection === ScrollDirectionEnum.HORIZONTAL}
          testID={id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.stickyContent}
          bounces={bounce && isIOS && true}
          overScrollMode={(bounce && isAndroid && 'always') || 'never'}
          {...(refresh && {
            refreshControl: (
              <RefreshControl
                tintColor={refreshControlColor && getColorStyle(refreshControlColor)}
                colors={refreshControlColor && [getColorStyle(refreshControlColor)]}
                refreshing={refreshing}
                onRefresh={() => {
                  onRefreshing()
                  if (onRefresh) {
                    onRefresh()
                  }
                }}
              />
            ),
          })}
          {...others}
        >
          <View
            style={{
              flex: 1,
              justifyContent: centerContent ? 'center' : 'flex-start',
            }}
          >
            {children}
          </View>
          <View style={{ justifyContent: 'flex-end' }}>{footer}</View>
        </ScrollViewNative>
      )
    }

    return (
      <ScrollViewNative
        horizontal={scrollDirection === ScrollDirectionEnum.HORIZONTAL}
        testID={id}
        contentContainerStyle={{ flexGrow: 1 }}
        ref={ref}
        showsVerticalScrollIndicator={false}
        bounces={bounce && isIOS && true}
        overScrollMode={(bounce && isAndroid && 'always') || 'never'}
        {...(refresh && {
          refreshControl: (
            <RefreshControl
              tintColor={refreshControlColor && getColorStyle(refreshControlColor)}
              colors={refreshControlColor && [getColorStyle(refreshControlColor)]}
              refreshing={refreshing}
              onRefresh={() => {
                onRefreshing()
                if (onRefresh) {
                  onRefresh()
                }
              }}
            />
          ),
        })}
        {...others}
      >
        {centerContent ? <View style={{ flex: 1, justifyContent: 'center' }}>{children}</View> : children}
      </ScrollViewNative>
    )
  },
)

ScrollView.displayName = ComponentName.ScrollView

export default ScrollView
