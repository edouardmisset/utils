/**
 * Returns the **last** object with the minimum value for the specified key from an array of objects.
 * If the array is empty, returns undefined.
 *
 * @template Object_ - The type of the objects in the array. Must extend ObjectOfType<unknown>.
 * @param {Object_[]} array - The array of objects to search.
 * @param {keyof Object_} key - The key to compare.
 * @returns {Object_ | undefined} - The object with the minimum value for the specified key, or undefined if the array is empty.
 *
 * @example
 * ```typescript
 * import { assertEquals } from '@std/assert'
 *
 * // Find object with minimum value
 * const array = [{ id: 1, value: 10 }, { id: 2, value: 5 }, { id: 3, value: 20 }]
 * assertEquals(minBy(array, 'value'), { id: 2, value: 5 })
 * ```
 *
 * @example
 * ```typescript
 * import { assertEquals } from '@std/assert'
 *
 * // Empty array returns undefined
 * assertEquals(minBy([], 'value'), undefined)
 * ```
 */
/** Values ordered by the default minBy comparison. */
export type MinByComparable = string | number
/** Keys whose values can be ordered by minBy. */
export type MinByComparableKey<Object_> = {
  [Key in keyof Object_]-?: Object_[Key] extends MinByComparable ? Key : never
}[keyof Object_]
/** Empty input can be called without an element type. */
export function minBy(array: readonly never[], key: string): undefined
/** Returns the last object with the minimum selected value. */
export function minBy<
  Object_ extends object,
  Key extends MinByComparableKey<Object_>,
>(
  array: readonly Object_[],
  key: Key,
): Object_ | undefined
/** Returns the last object with the minimum callback result. */
export function minBy<Object_ extends object>(
  array: readonly Object_[],
  key: (object_: Object_) => MinByComparable,
): Object_ | undefined
export function minBy<Object_ extends object>(
  array: readonly Object_[],
  key: keyof Object_ | ((object_: Object_) => MinByComparable),
): Object_ | undefined {
  const value = (object_: Object_) =>
    typeof key === 'function' ? key(object_) : object_[key]
  return array.length === 0 ? undefined : array.reduce(
    (
      currentMin,
      candidate,
    ) => (value(currentMin) < value(candidate) ? currentMin : candidate),
    array[0],
  )
}
