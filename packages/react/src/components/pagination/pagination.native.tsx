import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type ReactNode,
  type RefAttributes,
} from "react"
import type { ClickEvent } from "@/interfaces/clickEvent/clickEvent"
import {
  Pressable,
  Text,
  View,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { styles, themedStyles } from "./pagination.styles.native"
import type { PaginationProps } from "./pagination.types"
import { usePagination } from "./usePagination"

export type PaginationNativeRef = ComponentRef<typeof View>

const defaultPageLabel = (value: number): string => `Page ${value}`

type PaginationControlProps = {
  testId: string
  label: string
  arrow?: boolean
  disabled?: boolean
  current?: boolean
  onPress: (event: GestureResponderEvent) => void
  children: ReactNode
}

const PaginationControl = ({
  testId,
  label,
  arrow = false,
  disabled = false,
  current = false,
  onPress,
  children,
}: PaginationControlProps) => {
  const { mode, theme } = useTrilogyContext()
  return (
    <Pressable
      testID={testId}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled, selected: current }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.control,
        themedStyles[theme][mode].controlView,
        arrow && [styles.arrow, themedStyles[theme][mode].controlArrow],
        current && themedStyles[theme][mode].controlCurrent,
        disabled && themedStyles[theme][mode].controlDisabled,
        pressed && !current && !disabled
          ? themedStyles[theme][mode].controlPressed
          : undefined,
      ]}
    >
      {children}
    </Pressable>
  )
}

/**
 * Pagination navigation with previous/next controls and a window of pages.
 * @param pageCount {number} Total number of pages; nothing is rendered below 1
 * @param page {number} Controls the current page (1-based)
 * @param defaultPage {number} Initial page when uncontrolled; defaults to 1
 * @param onChange {(page: number, event: ClickEvent) => void} Reports a requested page change
 * @param showFirst {boolean} Keeps the first page visible; defaults to false
 * @param showLast {boolean} Keeps the last page visible; defaults to false
 * @param previousContent {ReactNode} Content of the previous control; defaults
to `<`
 * @param nextContent {ReactNode} Content of the next control; defaults to `>`
 * @param label {string} Accessible name of the navigation; defaults to
`Pagination`
 * @param previousLabel {string} Accessible name of the previous control;
defaults to `Previous page`
 * @param nextLabel {string} Accessible name of the next control; defaults to
`Next page`
 * @param pageLabel {(page: number) => string} Accessible name of a page;
defaults to `Page <number>`
 * @param id {string} Navigation identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style overrid
e
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param getHref {(page: number) => string} Builds a page destination; renders
anchors instead of buttons
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Pagination: ForwardRefExoticComponent<
  PaginationProps & RefAttributes<PaginationNativeRef>
> = forwardRef<PaginationNativeRef, PaginationProps>(
  (
    {
      pageCount,
      page,
      defaultPage,
      onChange,
      showFirst,
      showLast,
      previousContent,
      nextContent,
      label = "Pagination",
      previousLabel = "Previous page",
      nextLabel = "Next page",
      pageLabel = defaultPageLabel,
      id,
      testId,
      style,
    },
    ref
  ) => {
    const { mode, theme } = useTrilogyContext()
    const {
      count,
      page: current,
      entries,
      select,
    } = usePagination({
      pageCount,
      page,
      defaultPage,
      onChange,
      showFirst,
      showLast,
    })

    const content = useMemo(() => {
      const isFirst = current <= 1
      const isLast = current >= count
      const arrowText = (value: ReactNode, disabled: boolean) =>
        typeof value === "string" || typeof value === "number" ? (
          <Text
            style={[
              themedStyles[theme][mode].controlText,
              disabled && themedStyles[theme][mode].controlDisabledText,
            ]}
          >
            {value}
          </Text>
        ) : (
          value
        )
      return [
        <PaginationControl
          key="previous"
          arrow
          testId="pagination-previous"
          label={previousLabel}
          disabled={isFirst}
          onPress={(event) =>
            select(current - 1, event as unknown as ClickEvent)
          }
        >
          {arrowText(previousContent ?? "<", isFirst)}
        </PaginationControl>,
        ...entries.map((entry) =>
          typeof entry === "number" ? (
            <PaginationControl
              key={`page-${entry}`}
              testId={`pagination-page-${entry}`}
              label={pageLabel(entry)}
              current={entry === current}
              onPress={(event) => select(entry, event as unknown as ClickEvent)}
            >
              <Text
                style={[
                  themedStyles[theme][mode].controlText,
                  entry === current &&
                    themedStyles[theme][mode].controlCurrentText,
                ]}
              >
                {entry}
              </Text>
            </PaginationControl>
          ) : (
            <View
              key={entry}
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              style={[styles.ellipsis, themedStyles[theme][mode].ellipsisView]}
            >
              <Text style={themedStyles[theme][mode].ellipsisText}>…</Text>
            </View>
          )
        ),
        <PaginationControl
          key="next"
          arrow
          testId="pagination-next"
          label={nextLabel}
          disabled={isLast}
          onPress={(event) =>
            select(current + 1, event as unknown as ClickEvent)
          }
        >
          {arrowText(nextContent ?? ">", isLast)}
        </PaginationControl>,
      ]
    }, [
      count,
      current,
      entries,
      nextContent,
      nextLabel,
      pageLabel,
      previousContent,
      previousLabel,
      select,
      mode,
      theme,
    ])

    if (count < 1) return null
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        accessibilityRole="none"
        accessibilityLabel={label}
        style={[
          styles.root,
          themedStyles[theme][mode].rootView,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {content}
      </View>
    )
  }
)
Pagination.displayName = "Pagination"
