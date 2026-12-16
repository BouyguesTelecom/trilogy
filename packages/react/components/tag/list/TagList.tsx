import { forwardRef } from 'react'
import clsx from 'clsx'
import { TagListProps, TagListRef } from '@/components/tag/list/TagListProps'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { is } from '@/services/classify'
import { getJustifiedClassName } from '@/objects/facets/Justifiable'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * TagList Component
 * Container that lays out several Tag elements.
 * @param children {ReactNode} Tag elements of the list.
 * @param id {string} Id of the list element.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param align {Align | AlignValues | Alignable | AlignableValues} Horizontal alignment of the tags (START|CENTER|END).
 * @param marginless {boolean} Removes the margin of the list.
 * @param testId {string} Test id set as `data-testid` on the list.
 * @param className {string} Additional CSS classes on the list.
 */
const TagList = forwardRef<TagListRef, TagListProps>(({ className, id, align, marginless, testId, ...others }, ref) => {
  const { styled } = useTrilogyContext()

  return (
    <div
      data-testid={testId}
      ref={ref}
      id={id}
      className={hashClass(
        styled,
        clsx('tags', align && is(getJustifiedClassName(align)), marginless && is('marginless'), className),
      )}
      {...others}
    />
  )
})

TagList.displayName = ComponentName.TagList
export default TagList
