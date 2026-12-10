/**
 * Returns the **last**  object with the maximum value for the specified key from an array of objects.
 * If the array is empty, returns undefined.
 *
 * @template Object_ - The type of the objects in the array. Must extend ObjectOfType<unknown>.
 * @param {Object_[]} array - The array of objects to search.
 * @param {keyof Object_} key - The key to compare.
 * @returns {Object_ | undefined} - The object with the maximum value for the specified key, or undefined if the array is empty.
 *
 * @example
 * ```typescript
 * import { assertEquals } from '@std/assert'
 *
 * const array = [{ id: 1, value: 10 }, { id: 2, value: 5 }, { id: 3, value: 20 }]
 * const key = 'value'
 * assertEquals(maxBy(array, key), { id: 3, value: 20 })
 * ```
 *
 * @example
 * ```typescript
 * import { assertEquals } from '@std/assert'
 *
 * const key = 'value'
 * assertEquals(maxBy([], key), undefined)
 * ```
 */
/** Values ordered by the default maxBy comparison. */
export type MaxByComparable = string | number
/** Keys whose values can be ordered by maxBy. */
export type MaxByComparableKey<Object_> = {
  [Key in keyof Object_]-?: Object_[Key] extends MaxByComparable ? Key : never
}[keyof Object_]
/** Empty input can be called without an element type. */
export function maxBy(array: readonly never[], key: string): undefined
/** Returns the last object with the maximum selected value. */
export function maxBy<
  Object_ extends object,
  Key extends MaxByComparableKey<Object_>,
>(
  array: readonly Object_[],
  key: Key,
): Object_ | undefined
/** Returns the last object with the maximum callback result. */
export function maxBy<Object_ extends object>(
  array: readonly Object_[],
  key: (object_: Object_) => MaxByComparable,
): Object_ | undefined
export function maxBy<Object_ extends object>(
  array: readonly Object_[],
  key: keyof Object_ | ((object_: Object_) => MaxByComparable),
): Object_ | undefined {
  const value = (object_: Object_) =>
    typeof key === 'function' ? key(object_) : object_[key]
  return array.length === 0 ? undefined : array.reduce(
    (
      currentMax,
      candidate,
    ) => (value(currentMax) > value(candidate) ? currentMax : candidate),
    array[0],
  )
}
