import { filterBy } from './filter-by.ts'
import { keyBy } from './key-by.ts'
import { maxBy } from './max-by.ts'
import { minBy } from './min-by.ts'
import { sortBy } from './sort-by.ts'
import { randomItem } from './random-item.ts'
import { randomSort } from './random-sort.ts'
import { take } from './take.ts'

const records = [{ id: 1, name: 'Ada', active: true }] as const
filterBy({
  array: records,
  keyOrFunction: (record) => record.name,
  value: 'Ada',
})
maxBy(records, 'id')
minBy(records, (record) => record.name)
sortBy(records, 'name')
keyBy(records, (record) => record.id)
randomItem(records)
randomSort(records)
take(records, 1)

// @ts-expect-error selector output and match value must agree
filterBy({ array: records, keyOrFunction: (record) => record.name, value: 1 })
// @ts-expect-error booleans are not ordered by maxBy
maxBy(records, 'active')
// @ts-expect-error object values cannot be used as keys
keyBy(records, (record) => record)
// @ts-expect-error indexed reads can be absent, even for number arrays
const unchecked: number = ([] as number[])[0]
void unchecked
