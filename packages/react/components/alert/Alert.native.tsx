import { Column, Columns } from '@/components/columns'
import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconName, IconSize } from '@/components/icon'
import { Spacer, SpacerSize } from '@/components/spacer'
import { Text, TextLevels } from '@/components/text'
import { Title, TitleLevels } from '@/components/title'
import { View } from '@/components/view'
import { Alignable } from '@/objects/facets/Alignable'
import { TrilogyColor } from '@/objects/facets/Color'
import { TypographyBold } from '@/objects/Typography/TypographyBold'
import { getStatusIconName, getStatusStyle } from '@/objects/facets/Status'
import { FC, forwardRef } from 'react'
import { TouchableOpacity } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import LibToast from 'react-native-toast-message'
import { Row, Rows } from '@/components/rows'
import { AlertNativeRef, AlertProps, ToasterAlertPosition, ToasterStatusProps } from '@/components/alert/AlertProps'
import ToasterContext from '@/components/alert/context'
import { ToasterShowContext } from '@/components/alert/context/ToasterContextProps'
import { Theme } from '@/constants/theme'

/**
 * Function call by context for showing toast
 * @param params {ToasterShowContext}
 */
const showToast: ToasterShowContext = (params: ToasterStatusProps) => {
  const { position, duration, offset, title, description, onClick, closable, onHide, iconName, status } = params

  LibToast.show({
    type: 'tomatoToast',
    position: position || ToasterAlertPosition.BOTTOM,
    bottomOffset: offset || 10,
    topOffset: offset || 10,
    visibilityTime: duration || 5000,
    onHide,
    props: { title, description, closable, iconName, alert, onClick, status },
  })
}

/**
 * Alert Component
 * Inline message that informs the user about a status.
 * @param title {string | ReactNode} Alert title (Web: a string is rendered as a Title with the `markup` tag; Native: always rendered as text)
 * @param description {string | ReactNode} Alert description (a string is rendered as text)
 * @param iconName {IconName | IconNameValues} Custom icon. Default: icon matching `status`, or the info icon
 * @param status {StatusState | StatusStateValues} Status variant (INFO|SUCCESS|WARNING|ERROR). Without it, Web applies no status class and Native uses the main color
 * @param banner {boolean} Banner style (Web: `is-banner` class; Native: no border, no radius, centered text)
 * @param display {boolean} Shows the alert, renders an empty element when `false`. Default: true
 * @param onClick {(e?: OnClickEvent) => void} Called when the alert is clicked or pressed (Web: also stops event propagation)
 * @param accessibilityLabel {string} No effect: not read by the component
 * @param toaster {boolean} No effect: not read by the component
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param markup {AlertMarkup | AlertMarkupValues} Title tag (p|h2|h3|h4|h5|h6) applied to a string title
 * @param testId {string} Test id set as `data-testid`
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const Alert = forwardRef<AlertNativeRef, AlertProps>(
  ({ banner, status, iconName, title, description, onClick, display = true, ...others }, ref): JSX.Element => {
    const { color, backgroundColor } = getStatusStyle(status)
    let alertView: JSX.Element

    const styles = memoStyles({
      container: {
        width: '100%',
        paddingTop: 12,
        borderColor: status !== undefined ? color : backgroundColor,
        paddingBottom: 12,
        borderWidth: banner ? 0 : 1,
        backgroundColor: backgroundColor,
        borderRadius: banner ? 0 : Theme.radius.md,
        alignItems: 'baseline',
        textAlign: banner ? 'center' : 'left',
        paddingLeft: 12,
        paddingRight: 12,
      },
      description: {
        justifyContent: 'center',
        textAlignVertical: 'center',
        paddingLeft: 8,
      },
      containerTitle: {
        paddingLeft: 8,
        fontWeight: 'bold',
      },
    })

    // eslint-disable-next-line prefer-const
    alertView = (
      <View style={[styles.container, (others as any).style]} ref={ref}>
        <Columns gap={2} verticalAlign={Alignable.ALIGNED_START}>
          <Column narrow>
            <View style={{ marginTop: -2 }}>
              <Icon name={iconName ? iconName : getStatusIconName(status)} color={status || TrilogyColor.MAIN} />
            </View>
          </Column>
          <Column>
            <Rows {...{ style: { flexGrow: 1 } }} gap={description ? 2 : 0}>
              <Row>
                <Text style={[styles.containerTitle]} level={TextLevels.ONE} typo={TypographyBold.TEXT_WEIGHT_SEMIBOLD}>
                  {title}
                </Text>
              </Row>
              {description && <Spacer size={SpacerSize.ONE} />}
              <Row>
                {description && typeof description.valueOf() === 'string' ? (
                  <Text level={TextLevels.TWO} style={styles.description}>
                    {description}
                  </Text>
                ) : (
                  <View style={styles.description}>{description}</View>
                )}
              </Row>
            </Rows>
          </Column>
        </Columns>
      </View>
    )

    if (onClick && display)
      return (
        <View>
          <TouchableOpacity onPress={onClick} activeOpacity={0.85}>
            {alertView}
          </TouchableOpacity>
        </View>
      )

    if (!onClick && display) return alertView

    return <View />
  },
)

/**
 * ToasterAlert Component
 * Toast UI displayed by `ToasterAlertProvider` (Native: the props are received through a single `props` object).
 * @param title {string | ReactNode} Toast title (nothing is rendered without a title on Web)
 * @param description {string | ReactNode} Toast description
 * @param iconName {IconName | IconNameValues} Icon displayed in the toast
 * @param status {StatusState | StatusStateValues} Status variant (INFO|SUCCESS|WARNING|ERROR). Without it, Web uses the info style and Native uses the main color
 * @param closable {ClickEvent} Called with the click event when the close icon is clicked or pressed, which also closes the toast on Native
 * @param onClick {(e?: OnClickEvent) => void} Called when the toast is clicked or pressed (Web: also stops event propagation)
 * @param accessibilityLabel {string} No effect: not read by the component
 * @param deletable {ClickEvent | boolean} No effect: not read by the component
 * @param duration {number} No effect: not read by the component, the duration is handled by the provider
 * @param onShow {() => void} No effect: not read by the component, it is called by the provider
 * @param onHide {() => void} No effect: not read by the component, it is called by the provider
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param children {ReactNode} Custom toast content replacing the default layout
 * @param toasterChildren {ReactNode} Extra content displayed below the description
 * @param markup {AlertMarkup | AlertMarkupValues} Title tag (p|h2|h3|h4|h5|h6)
 * @param position {ToasterAlertPosition} Vertical position of the toast (top|bottom). Default: top
 * @param float {ToasterAlertFloat} Horizontal position of the toast (right|left). Default: left
 * @param offset {number} Offset from the screen edge. Default: 0
 * @param display {boolean} Shows the toast, hides it when `false`
 * @param testId {string} Test id set as `data-testid`
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
export const ToasterAlert: FC<{ props: ToasterStatusProps }> = ({ props }) => {
  const { title, description, iconName, status, closable, onClick } = props
  const { color, backgroundColor } = getStatusStyle(status)

  const styles = memoStyles({
    toaster: {
      padding: 24,
    },
    toasterContainer: {
      borderWidth: 1,
      borderColor: color,
      backgroundColor: backgroundColor,
      padding: 14,
      borderRadius: Theme.radius.md,
    },
  })

  return (
    <View style={styles.toaster}>
      <TouchableOpacity style={styles.toasterContainer} onPress={onClick}>
        <Columns>
          <Column size={1}>{iconName && <Icon name={iconName} color={status || TrilogyColor.MAIN} />}</Column>
          <Column>
            {title && <Title level={TitleLevels.SIX}>{title}</Title>}
            {description && (
              <>
                <Spacer size={SpacerSize.TWO} />
                <Text level={TextLevels.THREE}>{description}</Text>
              </>
            )}
          </Column>
          {closable && (
            <Column size={1}>
              <TouchableOpacity
                onPress={(e) => {
                  LibToast.hide()
                  closable(e)
                }}
              >
                <Icon name={IconName.TIMES} size={IconSize.SMALL} />
              </TouchableOpacity>
            </Column>
          )}
        </Columns>
      </TouchableOpacity>
    </View>
  )
}

/**
 * ToasterAlertProvider Component
 * Provides the toaster context (`show` and `hide`) and displays the toast triggered through it.
 * @param children {ReactNode} Application content wrapped by the provider
 * @param title {string | ReactNode} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param description {string | ReactNode} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param toasterChildren {ReactNode} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param iconName {IconName | IconNameValues} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param status {StatusState | StatusStateValues} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param deletable {ClickEvent | boolean} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param closable {ClickEvent} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param position {ToasterAlertPosition} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param float {ToasterAlertFloat} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param duration {number} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param offset {number} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param display {boolean} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param markup {AlertMarkup | AlertMarkupValues} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param onClick {ClickEvent} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param onShow {() => void} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param onHide {() => void} No effect: the provider only reads `children`, toast options are passed to `show()`
 * @param accessibilityLabel {string} No effect: the provider only reads `children`
 * @param testId {string} No effect: the provider only reads `children`
 * @param id {string} No effect: the provider only reads `children`
 * @param className {string} No effect: the provider only reads `children`
 */
export const ToasterAlertProvider = ({ children }: ToasterStatusProps): JSX.Element => {
  const toastConfig = {
    tomatoToast: ToasterAlert,
  }

  return (
    <ToasterContext.Provider value={{ show: showToast, hide: LibToast.hide }}>
      {children}
      <LibToast config={toastConfig} />
    </ToasterContext.Provider>
  )
}

Alert.displayName = ComponentName.Alert

export default Alert
