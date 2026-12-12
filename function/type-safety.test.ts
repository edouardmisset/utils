import { debounce } from './debounce.ts'
import { throttle } from './throttle.ts'
import { memoize } from './memoization.ts'

const debounced = debounce({
  callback: (name: string, count: number) => {
    void name
    void count
  },
  delay: 10,
})
const throttled = throttle({
  callback: (name: string, count: number) => {
    void name
    void count
  },
  delay: 10,
})
const memoized = memoize((id: number) => `user:${id}`)

debounced('Ada', 1)
throttled('Ada', 1)
const memoizedResult: string = memoized(7)
void memoizedResult
// @ts-expect-error callback parameter types are preserved
debounced(1, 'Ada')
// @ts-expect-error callback arity is preserved
throttled('Ada')
// @ts-expect-error memoized functions retain their argument types
memoized('7')
