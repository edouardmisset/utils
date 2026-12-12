import { assertEquals } from '@std/assert'
import { collectionKeyBy } from './collection-key-by.ts'

const userCollection = {
  '1': { id: 1, name: 'Alice' },
  '2': { id: 2, name: 'Bob' },
  '3': { id: 3, name: 'Charlie' },
} as const

Deno.test('collectionKeyBy', async (t) => {
  await t.step(
    'should transform a collection of objects into an object keyed by a specified key',
    () => {
      const collection = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }, {
        id: 3,
        name: 'Charlie',
      }]
      const key = 'id'
      assertEquals(collectionKeyBy(collection, key), userCollection)
      assertEquals(
        collectionKeyBy(collection, (user) => user.id),
        userCollection,
      )
    },
  )

  await t.step(
    'should transform an object of objects into an object keyed by a specified key',
    () => {
      const collection = {
        alice: { id: 1, name: 'Alice' },
        bob: { id: 2, name: 'Bob' },
        charlie: { id: 3, name: 'Charlie' },
      }
      const key = 'id'
      assertEquals(collectionKeyBy(collection, key), userCollection)
    },
  )

  await t.step('should return undefined for an empty collection', () => {
    const collection: Record<string, unknown>[] = []
    const key = 'id'
    assertEquals(collectionKeyBy(collection, key), undefined)
  })
})
