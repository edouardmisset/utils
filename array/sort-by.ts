const collator = new Intl.Collator(undefined, {
  numeric: true, // Better handling of numbers in strings
  sensitivity: 'base', // Case-insensitive sorting
})

/**
 * Sorts an array of objects by a specified property in ascending or descending
 * order.
 *
 * @template Object_ - A type that extends Record<string, string | number>.
 * @param {Object_[]} array - The array to sort.
 * @param {keyof Object_} property - The property to sort by.
 * @param {object} [options] - The sorting options.
 * @param {boolean} [options.descending=false] - Whether to sort in descending order.
 * @returns {Object_[]} - The new sorted array.
 *
 * @example
 * ```typescript
 * import { assertEquals } from '@std/assert'
 *
 * // Sort by value ascending (default)
 * const array = [{ id: 1, value: 10 }, { id: 2, value: 5 }, { id: 3, value: 20 }]
 * const sorted = sortBy(array, 'value')
 * assertEquals(sorted, [{ id: 2, value: 5 }, { id: 1, value: 10 }, { id: 3, value: 20 }])
 * ```
 *
 * @example
 * ```typescript
 * import { assertEquals } from '@std/assert'
 *
 * // Sort descending
 * const array = [{ id: 1, value: 10 }, { id: 2, value: 5 }, { id: 3, value: 20 }]
 * const sorted = sortBy(array, 'value', { descending: true })
 * assertEquals(sorted, [{ id: 3, value: 20 }, { id: 1, value: 10 }, { id: 2, value: 5 }])
 * ```
 */
/** Values supported by sortBy's built-in ordering. */
export type SortableValue = string | number
/** Keys whose values can be sorted by the built-in order. */
export type SortableKey<Object_> = {
  [Key in keyof Object_]-?: Object_[Key] extends SortableValue ? Key : never
}[keyof Object_]
/** Sorts by a comparable key or selector without mutating the input. */
export function sortBy<
  Key extends string,
  Object_ extends Record<Key, SortableValue>,
>(
  array: readonly Object_[],
  property: Key | ((object_: Object_) => SortableValue),
  options?: { descending?: boolean },
): Object_[] {
  const { descending = false } = options ?? {}
  return [...array].sort((left, right) => {
    const leftValue = typeof property === 'function'
      ? property(left)
      : left[property as Key]
    const rightValue = typeof property === 'function'
      ? property(right)
      : right[property as Key]
    const order = descending ? -1 : 1

    if (typeof leftValue === 'string' && typeof rightValue === 'string') {
      return collator.compare(leftValue, rightValue) * order
    }

    if (typeof leftValue === 'number' && typeof rightValue === 'number') {
      return (leftValue - rightValue) * order
    }
    return 0
  })
}

/**
 * Alias for the {@link sortBy} function.
 */
export const orderBy: typeof sortBy = sortBy
