import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconName, IconSize } from '@/components/icon'
import { Text } from '@/components/text'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { useEffect, useRef, useState, forwardRef } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { Pager } from '@/components/pagination/PaginationEnum'
import { PaginationNativeProps, PaginationNativeRef } from '@/components/pagination/PaginationProps'
import { Theme } from '@/constants/theme'

/**
 * Pagination Component
 * Page navigation with previous/next arrows and a sliding window of page numbers.
 * @param length {number} Total number of pages
 * @param defaultPage {number} Initially active page. Default: 1. Web: changing it moves to that page; Native: read on mount only.
 * @param onClick {(event: Pager) => void} Called with the pager (`currentPage`, `length`, `endPage`, `pages`) when the page changes. Web: the argument is also the click event (`Pager & MouseEvent<HTMLAnchorElement>`) and is not called for a disabled arrow; Native: the argument is the pager only.
 * @param testId {string} Test id (Web: `data-testid`; Native: `testID`)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param href {(page: number) => string} Builds the `href` of each arrow and page link from its target page number (SEO links)
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label set on the root view
 */
const Pagination = forwardRef<PaginationNativeRef, PaginationNativeProps>(
  ({ length, defaultPage = 1, onClick, testId, ...others }, ref): JSX.Element => {
    const [currentPage, setCurrentPage] = useState<number>(defaultPage)
    const [arrayPage] = useState<Array<number>>(Array.from(Array(length + 1).keys()))
    const prevCurrentPage = useRef<number>(currentPage)

    const [pager, setPager] = useState<Pager>({
      currentPage: currentPage,
      length: length,
      endPage: length + 1,
      pages: arrayPage,
    })

    useEffect(() => {
      // Calculate total pages
      let startPage = 1
      let endPage = 5

      if (length <= 5) {
        // less than pageSize(default is 5) total pages so show all
        startPage = 1
        endPage = length
      } else {
        // more than 3 total pages so calculate start and end pages
        if (currentPage <= 3) {
          startPage = 1
          endPage = 5
        } else if (currentPage + 3 >= length) {
          startPage = length - 4
          endPage = length
        } else {
          startPage = currentPage - 2
          endPage = currentPage + 2
        }
      }

      // Create an array of pages
      const pages = [...Array(endPage + 1 - startPage).keys()].map((i) => startPage + i)

      // Set pager object
      setPager({
        currentPage,
        length,
        endPage,
        pages,
      })
    }, [currentPage, length])

    useEffect(() => {
      if (onClick && prevCurrentPage.current !== currentPage) {
        onClick(pager)
      }
    }, [currentPage])

    const styles = memoStyles({
      container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
      },
      text: {
        color: getColorStyle(TrilogyColor.FONT),
        alignSelf: 'center',
        lineHeight: 0,
      },
      textCurrent: {
        color: getColorStyle(TrilogyColor.BACKGROUND),
        alignSelf: 'center',
        lineHeight: 0,
      },
      rounded: {
        backgroundColor: getColorStyle(TrilogyColor.MAIN),
        width: 26,
        height: 26,
        borderRadius: Theme.radius.full,
        justifyContent: 'center',
      },

      textContainer: {
        backgroundColor: getColorStyle(TrilogyColor.BACKGROUND),
        width: 26,
        height: 26,
        borderRadius: Theme.radius.full,
        justifyContent: 'center',
      },
      currentPage: {
        color: getColorStyle(TrilogyColor.MAIN),
      },
      dotsLeft: {
        color: getColorStyle(TrilogyColor.BACKGROUND),
        marginRight: 12,
      },
      dotsRight: {
        color: getColorStyle(TrilogyColor.BACKGROUND),
        marginRight: -12,
      },
    })

    return (
      <View ref={ref} style={styles.container} testID={testId} {...others}>
        <TouchableOpacity
          onPress={() => {
            if (currentPage !== 1) {
              setCurrentPage(currentPage - 1)
              prevCurrentPage.current = currentPage - 1
            }
          }}
        >
          <Icon name={IconName.ARROW_LEFT} size={IconSize.SMALL} color={TrilogyColor.MAIN} />
        </TouchableOpacity>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {!pager.pages.includes(1) && (
            <View>
              <Text style={styles.dotsLeft}>…</Text>
            </View>
          )}
          {pager.pages.map((pageNumber) => (
            <View key={pageNumber}>
              <TouchableOpacity
                style={currentPage === pageNumber ? styles.rounded : styles.textContainer}
                onPress={() => {
                  setCurrentPage(pageNumber)
                  prevCurrentPage.current = pageNumber
                }}
              >
                <Text style={currentPage === pageNumber ? styles.textCurrent : styles.text}>{pageNumber}</Text>
              </TouchableOpacity>
            </View>
          ))}
          {!pager.pages.includes(length) && (
            <View style={{ marginRight: 15 }}>
              <Text style={styles.dotsRight}>…</Text>
            </View>
          )}
        </View>
        <TouchableOpacity
          onPress={() => {
            if (currentPage !== Math.max(length)) {
              setCurrentPage(currentPage + 1)
              prevCurrentPage.current = currentPage + 1
            }
          }}
        >
          <Icon name={IconName.ARROW_RIGHT} size={IconSize.SMALL} color={TrilogyColor.MAIN} />
        </TouchableOpacity>
      </View>
    )
  },
)

Pagination.displayName = ComponentName.Pagination

export default Pagination
