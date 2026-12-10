import { assertEquals } from '@std/assert'
import { isDateInRangeOption } from './is-date-in-range.ts'
import { isYearOption } from './is-date-in-year.ts'

Deno.test('date option guards reject malformed unknown values', () => {
  assertEquals(isDateInRangeOption(null), false)
  assertEquals(
    isDateInRangeOption({ startDate: 'today', endDate: new Date() }),
    false,
  )
  assertEquals(
    isDateInRangeOption({ startDate: new Date(), endDate: new Date() }),
    true,
  )
  assertEquals(isYearOption(undefined), false)
  assertEquals(isYearOption({ year: '2024' }), false)
  assertEquals(isYearOption({ year: 2024 }), true)
})
