import type { ObjectOfType } from './type-helpers.ts'

const values: ObjectOfType = { name: 'Ada', count: 1 }
const unknownValue: unknown = values.name
void unknownValue

// @ts-expect-error the default value type is unknown, not any
const unsafeString: string = values.name
void unsafeString
