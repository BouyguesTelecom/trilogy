import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { useEffect, useState, forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { CountdownFormat, CountdownUnite } from '@/components/countdown/CountdownEnum'
import { CountdownProps, CountdownRef } from '@/components/countdown/CountdownProps'

const calculateTimer = (timeDifference: number) => {
  const seconds = Math.floor((timeDifference / 1000) % 60)
  const minutes = Math.floor((timeDifference / 1000 / 60) % 60)
  const hours = Math.floor((timeDifference / (1000 * 60 * 60)) % 24)
  const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24))

  return { days, hours, minutes, seconds }
}

/**
 * Countdown Component
 * Displays the time left until a deadline, refreshed every second.
 * @param deadline {Date} Date to reach before the end of the countdown. Web: only read on first render; Native: follows changes of the prop
 * @param format {CountdownFormat} Units displayed (dd-hh-mm-ss|hh-mm-ss|mm-ss|ss|dd|dd-hh|dd-hh-mm). Default: all units; units with a non-zero value are always displayed
 * @param small {boolean} Smaller countdown
 * @param inverted {boolean} Not read by the component, so it has no effect
 * @param event {(e?: OnClickEvent) => void} Called with `null` as event when the countdown reaches zero
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute (`nativeID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 */
const Countdown = forwardRef<CountdownRef, CountdownProps>(
  ({ deadline, className, id, format, event, small, inverted, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()
    const [timeLeft] = useState(deadline)
    const initialTimeDifference = deadline.getTime() - new Date().getTime()
    const initialTimer = calculateTimer(initialTimeDifference)
    const [timer, setTimer] = useState(initialTimer)
    const [init, setInit] = useState(false)
    const show = [timer.days != 0, timer.hours != 0, timer.minutes != 0, timer.seconds != 0]
    const parsedFormat = format?.split('-')

    const classes = hashClass(styled, clsx('countdown', small && is('small'), className))

    if (parsedFormat) {
      parsedFormat.forEach((item) => {
        switch (item) {
          case 'dd':
            show[CountdownUnite.DAY] = true
            break
          case 'hh':
            show[CountdownUnite.HOUR] = true
            break
          case 'mm':
            show[CountdownUnite.MIN] = true
            break
          case 'ss':
            show[CountdownUnite.SEC] = true
            break
          default:
            break
        }
      })
    } else {
      show[CountdownUnite.DAY] = true
      show[CountdownUnite.HOUR] = true
      show[CountdownUnite.MIN] = true
      show[CountdownUnite.SEC] = true
    }

    useEffect(() => {
      setInterval(() => {
        const difference = timeLeft.getTime() - new Date().getTime()
        if (difference > 0) {
          switch (format) {
            case CountdownFormat.DAY:
              setTimer({
                days: Math.ceil(difference / (1000 * 60 * 60 * 24)),
                hours: 0,
                minutes: 0,
                seconds: 0,
              })
              break
            case CountdownFormat.DAY_HOUR:
              setTimer({
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.ceil((difference / (1000 * 60 * 60)) % 24),
                minutes: 0,
                seconds: 0,
              })
              break
            case CountdownFormat.DAY_HOUR_MIN:
              setTimer({
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.ceil((difference / 1000 / 60) % 60),
                seconds: 0,
              })
              break
            default:
              setTimer({
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
              })
              break
          }
        }
        setInit(true)
      }, 1000)
    }, [timeLeft, format])

    useEffect(() => {
      if (timer.days + timer.hours + timer.minutes + timer.seconds === 0 && event && init) {
        event(null)
        setInit(false)
      }
    }, [timer, event, init])

    return (
      <ul ref={ref} id={id} className={classes} data-testid={testId} {...others}>
        {(show[CountdownUnite.DAY] || timer.days != 0) && (
          <li className={hashClass(styled, clsx('count'))}>
            <span className={hashClass(styled, clsx('value'))}>
              {String(timer.days ? timer.days : 0).padStart(2, '0')}
            </span>
            J
          </li>
        )}
        {(show[CountdownUnite.HOUR] || timer.hours != 0) && (
          <li className={hashClass(styled, clsx('count'))}>
            <span className={hashClass(styled, clsx('value'))}>
              {String(timer.hours ? timer.hours : 0).padStart(2, '0')}
            </span>
            H
          </li>
        )}
        {(show[CountdownUnite.MIN] || timer.minutes != 0) && (
          <li className={hashClass(styled, clsx('count'))}>
            <span className={hashClass(styled, clsx('value'))}>
              {String(timer.minutes ? timer.minutes : 0).padStart(2, '0')}
            </span>
            M
          </li>
        )}
        {(show[CountdownUnite.SEC] || timer.seconds != 0) && (
          <li className={hashClass(styled, clsx('count'))}>
            <span className={hashClass(styled, clsx('value'))}>
              {String(timer.seconds ? timer.seconds : 0).padStart(2, '0')}
            </span>
            S
          </li>
        )}
      </ul>
    )
  },
)
Countdown.displayName = ComponentName.Countdown
export default Countdown
