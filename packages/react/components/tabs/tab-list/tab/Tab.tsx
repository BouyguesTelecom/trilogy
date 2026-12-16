import { ComponentName } from '@/components/enumsComponentsName'
import { Icon } from '@/components/icon'
import { Sticker } from '@/components/sticker'
import { TabsContext } from '@/components/tabs/context'
import { TabProps, TabRef } from '@/components/tabs/tab-list/tab/TabProps'
import { Text } from '@/components/text'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { MouseEvent as ReactMouseEvent, forwardRef, useCallback, useContext, useEffect, useMemo } from 'react'

/**
 * Tab Component
 * Single tab of a TabList; activates its panel, or acts as a link when `to` or `href` is set.
 * @param label {string} Text of the tab.
 * @param iconName {IconNameValues | IconName} Name of the icon displayed in the tab.
 * @param sticker {string | TabSticker} Sticker displayed above the tab: a label, or `{ label, iconName, variant }`.
 * @param active {boolean} Activates this tab when true.
 * @param disabled {boolean} Disables the tab: click and press are ignored.
 * @param to {string} Link target. Web: renders `routerLink` instead of a button and does not activate the tab. Native: opens the URL with `Linking` and does not activate the tab.
 * @param href {string} Link target. Web: renders `routerLink` instead of a button and does not activate the tab. Native: opens the URL with `Linking` and does not activate the tab.
 * @param onClick {(event?: OnClickEvent) => void} Called on click or press when the tab is not disabled.
 * @param id {string} Id of the tab element.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param routerLink {ElementType} Element used to render the tab when `to` or `href` is set. Default: `a`.
 * @param ariaControls {string} Id of the panel controlled by the tab, set as `aria-controls`.
 * @param testId {string} Test id set as `data-testid` on the tab.
 * @param className {string} Additional CSS classes on the tab.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label of the touchable tab.
 */
const Tab = forwardRef<TabRef, TabProps>(
  (
    {
      active,
      className,
      onClick,
      routerLink = 'a',
      iconName,
      label,
      sticker,
      disabled,
      testId,
      ariaControls,
      ...others
    },
    ref,
  ) => {
    const { styled } = useTrilogyContext()
    const { index, ...props } = others as any
    const { activeIndex, setActiveIndex, small } = useContext(TabsContext)

    const Tag = others.href || others.to ? routerLink : 'button'

    const isActive = useMemo(() => activeIndex === index, [activeIndex, index])
    const classes = hashClass(styled, clsx('tab', className, { 'is-active': isActive }))

    const stickerProps = typeof sticker === 'string' ? { label: sticker } : sticker

    const handleClick = useCallback(
      (e: ReactMouseEvent) => {
        if (!disabled) {
          if (!others.href && !others.to) setActiveIndex(index)
          if (onClick) onClick(e)
        }
      },
      [disabled, onClick, index, setActiveIndex],
    )

    useEffect(() => {
      if (active) setActiveIndex(index)
    }, [active, setActiveIndex, index])

    return (
      <Tag
        ref={ref}
        aria-controls={ariaControls}
        aria-disabled={disabled}
        aria-selected={isActive}
        data-tab-navigation=''
        disabled={disabled}
        className={classes}
        role='tab'
        data-testid={testId}
        data-index={index}
        onClick={handleClick}
        {...props}
      >
        {stickerProps && <Sticker small className='tab-sticker' {...stickerProps} />}
        <div className={hashClass(styled, 'tab-icon')}>
          {iconName && <Icon size={small ? 'small' : 'medium'} name={iconName} />}
        </div>
        {label && <Text data-label={label}>{label}</Text>}
      </Tag>
    )
  },
)

Tab.displayName = ComponentName.Tab
export default Tab
