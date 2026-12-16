import { AutoLayout } from '@/components/autolayout'
import { ComponentName } from '@/components/enumsComponentsName'
import { Link } from '@/components/link'
import { Text, TextLevels } from '@/components/text'
import { TimelineContentNativeRef, TimelineContentProps } from '@/components/timeline/content/TimelineContentProps'
import { TimelineItemContext } from '@/components/timeline/item/TimelineItem.native'
import { TypographyColor } from '@/objects/Typography/TypographyColor'
import { useContext, forwardRef } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'

/**
 * Timeline Content Component
 * Heading, text and optional link of a timeline item.
 * @param children {ReactNode} Custom content that replaces heading, content and link
 * @param heading {string} Heading text
 * @param content {string} Text content
 * @param linkLabel {string} Label of the link, shown only with linkTo
 * @param linkTo {string} Link target, shown only with linkLabel
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 * @param testId {string} Test id for test integration (data-testid)
 */
const TimelineContent = forwardRef<TimelineContentNativeRef, TimelineContentProps>(
  ({ content, heading, linkLabel, linkTo, children }, ref): JSX.Element => {
    const timelineContextValues = useContext(TimelineItemContext)

    const styles = memoStyles({
      container: {
        flex: 6,
        marginBottom: 8,
        marginLeft: 4,
      },
      heading: {
        marginBottom: 4,
        marginTop: 8,
      },
      content: {
        fontWeight: timelineContextValues.active ? '600' : '400',
        marginBottom: 4,
      },
      link: {
        marginTop: 6,
      },
    })

    return children ? (
      <View ref={ref} style={styles.container}>
        <AutoLayout>{children}</AutoLayout>
      </View>
    ) : (
      <View ref={ref} style={styles.container}>
        {!!heading && (
          <Text level={TextLevels.THREE} style={styles.heading} typo={TypographyColor.TEXT_MAIN}>
            {heading}
          </Text>
        )}
        {!!content && (
          <Text level={TextLevels.TWO} style={styles.content}>
            {content}
          </Text>
        )}
        {linkLabel && linkTo && (
          <TouchableOpacity testID='click-id'>
            <View style={styles.link}>
              <Link to={linkTo}>{linkLabel}</Link>
            </View>
          </TouchableOpacity>
        )}
      </View>
    )
  },
)

TimelineContent.displayName = ComponentName.TimelineContent

export default TimelineContent
