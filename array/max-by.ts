import type { ObjectOfType } from '@edouardmisset/type'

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
export function maxBy<Object_ extends ObjectOfType<unknown>>(
  array: Object_[],
  key: keyof Object_ | ((object_: Object_) => Object_[keyof Object_]),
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
