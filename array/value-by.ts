/** Reads a selected property or computes a selected value. */
export function valueBy<Object_ extends object>(
  object_: Object_,
  keyOrFunction: keyof Object_ | ((object_: Object_) => unknown),
): unknown {
  return typeof keyOrFunction === 'function'
    ? keyOrFunction(object_)
    : object_[keyOrFunction]
}
