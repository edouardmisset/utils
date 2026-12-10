import type { CallbackAndDelay } from '@edouardmisset/type'

/**
 * Parameters for the debounce function.
 */
type DebounceParameters<Arguments extends unknown[]> =
  & CallbackAndDelay<Arguments>
  & {
    /**
     * An optional object to store the timer ID, allowing external control or
     * cancellation.
     */
    timerId?: { id: ReturnType<typeof setTimeout> | -1 }
  }

/**
 * Creates a debounced function that delays invoking the provided callback until
 * after wait 'delay' milliseconds have elapsed since the last time the debounced
 * function was invoked.
 *
 * @param {DebounceParameters} parameters - The parameters for the debounce function.
 * @returns {AnyVoidFunction} - A new function that debounces the callback.
 *
 * @example
 * ```typescript
 * import { assert } from '@std/assert'
 *
 * // Create a debounced function
 * const debouncedFunction = debounce({ callback: () => console.log('Hello'), delay: 1000 })
 * assert(typeof debouncedFunction === 'function')
 *
 * // Note: In actual usage, call the function and it will execute after the delay
 * // debouncedFunction() // 'Hello' will be logged after 1000ms
 * ```
 */
export const debounce = <Arguments extends unknown[]>(
  parameters: DebounceParameters<Arguments>,
): (...arguments_: Arguments) => void => {
  const { callback, delay = 50, timerId = { id: -1 } } = parameters

  return (...arguments_: Arguments) => {
    if (timerId.id !== -1) clearTimeout(timerId.id)

    timerId.id = setTimeout(() => {
      callback(...arguments_)
    }, delay)
  }
}
