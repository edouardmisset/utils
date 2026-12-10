export type IsAny<Value> = 0 extends 1 & Value ? true : false
type ContainsAny<Value, Depth extends unknown[] = []> = Depth['length'] extends
  5 ? false
  : IsAny<Value> extends true ? true
  : Value extends Date | RegExp | Error | Map<unknown, unknown> | Set<unknown>
    ? false
  : Value extends (...args: infer Arguments) => infer Result ? true extends
      | ContainsAny<Arguments, [...Depth, unknown]>
      | ContainsAny<Result, [...Depth, unknown]> ? true
    : false
  : Value extends readonly (infer Item)[]
    ? ContainsAny<Item, [...Depth, unknown]>
  : Value extends object ? true extends {
      [Key in keyof Value]: ContainsAny<Value[Key], [...Depth, unknown]>
    }[keyof Value] ? true
    : false
  : false
export type AnyPublicSignature<Module> = {
  [Key in keyof Module]: Module[Key] extends
    (...args: infer Arguments) => infer Result
    ? ContainsAny<[Arguments, Result]> extends true ? Key : never
    : never
}[keyof Module]
export type AssertNever<Value extends never> = Value
