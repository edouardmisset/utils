import type { ObjectOfType } from '@edouardmisset/type'
import { valueBy } from './value-by.ts'

/**
 * Selects a property or computed value from each object in an array.
 *
 * @template Object_ - The type of the objects in the array.
 * @template Key - The type of the key to select from the objects.
 * @param {Object_[]} array - The array of objects.
 * @param {Key} key - The property key or selector function.
 * @returns An array of the selected values.
 *
 * @example
 * ```typescript
 * import { assertEquals } from '@std/assert'
 *
 * const array = [{ a: 1, b: 2 }, { a: 3, b: 4 }]
 * assertEquals(selectBy(array, 'b'), [2, 4])
 * assertEquals(selectBy(array, (object) => object.a + object.b), [3, 7])
 * ```
 */
export function selectBy<
  Object_ extends ObjectOfType<unknown>,
  Key extends keyof Object_,
>(
  array: readonly Object_[],
  key: Key,
): Object_[Key][]
/** Selects a computed value from each object. */
export function selectBy<Object_ extends ObjectOfType<unknown>, Value>(
  array: readonly Object_[],
  selector: (object_: Object_) => Value,
): Value[]
export function selectBy<Object_ extends ObjectOfType<unknown>>(
  array: readonly Object_[],
  key: keyof Object_ | ((object_: Object_) => unknown),
): unknown[] {
  const result: unknown[] = []
  for (const item of array) {
    if (typeof key === 'function') result.push(valueBy(item, key))
    else if (Object.hasOwn(item, key)) result.push(valueBy(item, key))
  }
  return result
}
