import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { HeroProps, HeroRef } from '@/components/hero/HeroProps'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getBackgroundClassName } from '@/objects/atoms/Background'
import { has, is } from '@/services/classify'

/**
 * Hero Component
 * Banner section with a background color or image, optionally overlapped by other components.
 * @param children {ReactNode} Hero content
 * @param backgroundColor {TrilogyColor | TrilogyColorValues} Background color. Native: takes precedence over `backgroundSrc`.
 * @param backgroundSrc {string} Background image source (url on Web; uri on Native, a `require` number is also accepted)
 * @param inverted {boolean} Inverted style (`is-inverted` class on Web; inverted state for the children on Native, only with `backgroundColor`)
 * @param overlap {ReactNode[] | boolean} Overlapping components (Native: up to two elements rendered over the bottom edge, give each a key). Web: only adds the `is-overlapped` class, the elements are not rendered.
 * @param onClick {(e?: OnClickEvent) => void} Called on click (press on Native)
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param backgroundHeight {BackgroundHeight} Hero height (SMALL=100|MEDIUM=150|LARGE=200|HUGE=300), also used to position the overlap. Default: `auto`, from 150 to 350 high.
 */
const Hero = forwardRef<HeroRef, HeroProps>(
  (
    { children, backgroundColor, backgroundSrc, inverted, className, id, onClick, overlap, testId, ...others },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx(
        'hero',
        backgroundColor && has(getBackgroundClassName(backgroundColor)),
        backgroundSrc && has('background'),
        (inverted && is('inverted')) || is('base'),
        overlap && is('overlapped'),
        className,
      ),
    )

    return (
      <section
        data-testid={testId}
        ref={ref}
        id={id}
        onClick={onClick && onClick}
        className={classes}
        {...(backgroundSrc && {
          style: { backgroundImage: `url(${backgroundSrc})` },
        })}
        {...others}
      >
        <div className={hashClass(styled, clsx('hero-body'))}>{children}</div>
      </section>
    )
  },
)

Hero.displayName = ComponentName.Hero
export default Hero
