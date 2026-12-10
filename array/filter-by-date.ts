import {
  DurationAndReferenceDate,
  isDateCompatible,
  isDateInDuration,
  isDateInRange,
  isDateInRangeOption,
  isDateInYear,
  isValidDate,
  isYearOption,
  StartAndEndDate,
  YearOption,
} from '@edouardmisset/date'
import { err, ok, type Result } from '@edouardmisset/function'
import type { ObjectOfType } from '@edouardmisset/type'

/**
 * Creates a filter function that can be used to filter an array of objects
 * based on a date property and provided filter options.
 *
 * NOTE: By default it checks if the date provided is within the last year
 *
 * NOTE 2: The filter function filters out objects that do not have a valid
 * date.
 *
 * @template Object_ - The type of object in the array to filter.
 * @param {Object_[]} array - The array of objects to filter.
 * @param {keyof Object_} dateKey - The key of the date property in the objects to
 * filter.
 * @param {FilterOptions} [options={}] - The filter options to use.
 * @returns {Result<(object_: Object_) => boolean, Error>} - Returns a Result
 * containing either a filter function or an Error for invalid date ranges.
 *
 * @example
 * ```typescript
 * // Filter an array of objects by a year
 * import { assertEquals } from '@std/assert'
 *
 * const dates = [{ date: new Date(2020, 0, 1) }, { date: new Date(2021, 0, 1) }]
 * const result = filterByDate({array:dates, keyOrFunction: 'date', options: { year: 2020 }})
 *
 * assertEquals(result.error, undefined)
 * assertEquals(result.data, [{ date: new Date(2020, 0, 1) }])
 * ```
 *
 * @example
 * ```typescript
 * // Filter an array of objects by a date range
 * import { assertEquals } from '@std/assert'
 *
 * const dates = [{ date: new Date(2020, 0, 1) }, { date: new Date(2021, 0, 1) }]
 * const result = filterByDate({array:dates, keyOrFunction: object_ => object_.date, options: { startDate: new Date(2019, 6, 1), endDate: new Date(2020, 11, 31) }})
 *
 * assertEquals(result.error, undefined)
 * assertEquals(result.data, [{ date: new Date(2020, 0, 1) }])
 * ```
 *
 * @example
 * ```typescript
 * // Filter by duration from a reference date
 * import { assertEquals } from '@std/assert'
 *
 * const dates = [{ date: new Date(2020, 7, 1) }, { date: new Date(2021, 0, 1) }]
 * const result = filterByDate({array:dates, keyOrFunction: 'date', options: { referenceDate: new Date(2020, 4, 1), durationInMS: 1000 * 60 * 60 * 24 * 180 }}) // 180 days
 *
 * assertEquals(result.error, undefined)
 * assertEquals(result.data, [{ date: new Date(2020, 7, 1) }])
 * ```
 */
export function filterByDate<Object_ extends ObjectOfType<unknown>>(
  { array, options, keyOrFunction = 'date' }: FilterByDateParams<Object_>,
): Result<readonly Object_[], Error> {
  if (
    isDateInRangeOption(options) &&
    !isValidDate(options.startDate, options.endDate)
  ) {
    return err(
      new Error(
        `Invalid date range. startDate: ${options.startDate} - endDate: ${options.endDate}`,
      ),
    )
  }

  if (Object.keys(options).length === 0) return ok(array)

  const includesDate: (date: Date) => boolean = isYearOption(options)
    ? (date) => isDateInYear(date, options.year)
    : isDateInRangeOption(options)
    ? (date) => isDateInRange(date, options)
    : (date) => isDateInDuration(date, options)

  return ok(array.filter((o) => {
    const dateValue = typeof keyOrFunction === 'function'
      ? keyOrFunction(o)
      : o[keyOrFunction]

    if (!isDateCompatible(dateValue)) return false

    const date = dateValue instanceof Date ? dateValue : new Date(dateValue)
    return isValidDate(date) && includesDate(date)
  }))
}

/**
 * The filter options for the {@link filterByDate} function.
 * This can be a year, a start and end date, or a duration from a reference date.
 */
export type FilterOptions =
  | YearOption
  | StartAndEndDate
  | DurationAndReferenceDate

/** Parameters for the {@link filterByDate} function. */
export type FilterByDateParams<Object_ extends ObjectOfType<unknown>> = {
  /** The array of objects to filter. */
  array: readonly Object_[]
  /** The filter options to use @see {@link FilterOptions}. */
  options: FilterOptions
  /** The object's key representing the date field or function to use to extract
   * the date from each object.
   */
  keyOrFunction: ((o: Object_) => Date) | keyof Object_
}
