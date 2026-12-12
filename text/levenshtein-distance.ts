/**
 * Calculates the distance between two strings.
 *
 * @param {string} source - the first string to compare against
 * @param {string} target - the second string
 * @returns {number} - The number of character difference
 *
 * @example
 * ```typescript
 * import { assertEquals } from '@std/assert'
 *
 * // Identical strings have distance 0
 * assertEquals(levenshteinDistance('hi', 'hi'), 0)
 * ```
 *
 * @example
 * ```typescript
 * import { assertEquals } from '@std/assert'
 *
 * // Different strings
 * assertEquals(levenshteinDistance('hello', 'hi'), 4)
 * assertEquals(levenshteinDistance('kitten', 'sitting'), 3)
 * ```
 */
export function levenshteinDistance(source: string, target: string): number {
  if (!source.length) return target.length
  if (!target.length) return source.length

  const distanceGrid: number[][] = []
  for (let currentIndex = 0; currentIndex <= target.length; currentIndex++) {
    const currentRow = [currentIndex, ...new Array<number>(source.length)]
    distanceGrid[currentIndex] = currentRow
    const previousRow = distanceGrid[currentIndex - 1]
    for (
      let comparisonIndex = 1;
      comparisonIndex <= source.length;
      comparisonIndex++
    ) {
      currentRow[comparisonIndex] = currentIndex === 0
        ? comparisonIndex
        : Math.min(
          (previousRow?.[comparisonIndex] ?? 0) + 1,
          (currentRow[comparisonIndex - 1] ?? 0) + 1,
          (previousRow?.[comparisonIndex - 1] ?? 0) +
            (source[comparisonIndex - 1] === target[currentIndex - 1] ? 0 : 1),
        )
    }
  }
  return distanceGrid[target.length]?.[source.length] ?? 0
}
