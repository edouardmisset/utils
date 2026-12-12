/** Returns the last value whose selected value wins the comparison. */
export function extremeBy<Object_, Value>(
  array: readonly Object_[],
  select: (object_: Object_) => Value,
  isBetter: (current: Value, candidate: Value) => boolean,
): Object_ | undefined {
  if (array.length === 0) return undefined
  return array.reduce((current, candidate) =>
    isBetter(select(current), select(candidate)) ? current : candidate
  )
}
