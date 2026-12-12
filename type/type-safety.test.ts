import type { KeysOfType, ObjectOfType } from './type-helpers.ts'

const values: ObjectOfType = { name: 'Ada', count: 1 }
const unknownValue: unknown = values.name
void unknownValue

// @ts-expect-error the default value type is unknown, not any
const unsafeString: string = values.name
void unsafeString

type Comparable = KeysOfType<{
  id: number
  name: string
  active: boolean
  optional?: string
}, string | number>
const comparableKey: Comparable = 'id'
void comparableKey
// @ts-expect-error boolean keys are excluded
const invalidComparableKey: Comparable = 'active'
void invalidComparableKey
