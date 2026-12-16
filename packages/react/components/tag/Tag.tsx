import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getColorClassName, TrilogyColor, TrilogyColorValues } from '@/objects/facets/Color'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { Icon } from '@/components/icon'
import { TagProps, TagRef } from '@/components/tag/TagProps'

/**
 * Tag Component
 * Small pill that labels or categorizes an item, with an optional icon.
 * @param label {string} Text of the tag.
 * @param variant {TagVariant | TagVariantValues} Color variant (SUCCESS|INFO|ERROR|WARNING). Native: without variant, a neutral background is used.
 * @param inverted {boolean} Inverted colors. Native: light background with the variant color on the text.
 * @param small {boolean} Smaller tag.
 * @param iconName {IconName} Icon displayed before the label.
 * @param testId {string} Test id. Web: `data-testid` on the root. Native: `<testId>-icon` on the icon only, the root has none.
 * @param id {string} Id of the root element.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes on the root element.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label of the root view.
 **/
const Tag = forwardRef<TagRef, TagProps>(
  ({ label, className, id, variant, inverted, small, iconName, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()

    const tagClassNames = hashClass(
      styled,
      clsx(
        'tag',
        variant && is(getColorClassName(variant as TrilogyColor | TrilogyColorValues)),
        inverted && is('inverted'),
        small && is('small'),
        className,
      ),
    )

    const tagIconClassNames = clsx(variant && is(getColorClassName(variant as TrilogyColor | TrilogyColorValues)))

    return (
      <span ref={ref} id={id} className={tagClassNames} data-testid={testId} {...others}>
        {iconName && <Icon className={tagIconClassNames} name={iconName} />}
        {label}
      </span>
    )
  },
)

Tag.displayName = ComponentName.Tag
export default Tag
