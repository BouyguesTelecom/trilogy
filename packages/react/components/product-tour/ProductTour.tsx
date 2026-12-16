import { useEffect, useState, forwardRef } from 'react'
import { has, is } from '@/services/classify'
import { ProductTourRef, ProductTourWebProps } from '@/components/product-tour/ProductTourProps'
import { Icon, IconName, IconSize } from '@/components/icon'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * Product Tour Component
 * Callout bubble that guides users through a feature, with an optional arrow, avatar and close icon.
 * @param children {ReactNode} Content of the tour step
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param active {boolean} Displays the component. Default: false.
 * @param arrowDirection {ArrowDirection | ArrowDirectionValues} Side of the arrow (UP|BOTTOM|LEFT|RIGHT), no arrow when not set
 * @param arrowAlign {ArrowAlign | ArrowAlignValues} Position of the arrow along its side (ONE_FIFTH|ONE_QUARTER|ONE_THRID|TWO_FIFTHS|THREE_FIFTHS|TWO_THIRDS|THREE_QUARTERS|FOUR_FIFTHS)
 * @param closeable {boolean} Displays a close icon that hides the component on click
 * @param avatarSrc {string} Source of the avatar image, no avatar when not set
 * @param avatarDirection {AvatarDirection | AvatarDirectionValues} Side of the avatar (LEFT|RIGHT)
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const ProductTour = forwardRef<ProductTourRef, ProductTourWebProps>(({
  children,
  className,
  id,
  active,
  arrowDirection,
  arrowAlign,
  closeable,
  avatarSrc,
  avatarDirection,
  ...others
}, ref): JSX.Element => {
  const [display, setDisplay] = useState<boolean>(active || false)
  const { styled } = useTrilogyContext()

  useEffect(() => {
    setDisplay(active || false)
  }, [active])

  const classes = hashClass(
    styled,
    clsx('product-tour', display && is('active'), avatarDirection && has(`icon-${avatarDirection}`), className),
  )

  return (
    <div ref={ref} id={id} className={classes} {...others}>
      {arrowDirection && (
        <div className={hashClass(styled, clsx('arrow', is(arrowDirection), arrowAlign && is(arrowAlign)))} />
      )}
      {avatarSrc && (
        <span className={hashClass(styled, clsx('icon', is('medium')))}>
          <img className={hashClass(styled, clsx(is('rounded')))} src={avatarSrc} />
        </span>
      )}
      {closeable && (
        <div style={{ cursor: 'pointer' }} onClick={() => setDisplay(!display)}>
          <Icon size={IconSize.SMALL} name={IconName.TIMES} className='close' />
        </div>
      )}
      <div className={hashClass(styled, clsx('product-tour-content'))}>{children}</div>
    </div>
  )
})

ProductTour.displayName = ComponentName.ProductTour
export default ProductTour
