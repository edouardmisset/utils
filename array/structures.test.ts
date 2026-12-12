import { assertEquals } from '@std/assert'
import {
  Graph,
  Heap,
  Queue,
  SinglyLinkedList,
  Stack,
  Tree,
} from './structures.ts'

Deno.test('basic collection operations', () => {
  const list = new SinglyLinkedList<number>()
  list.append(2)
  list.prepend(1)
  assertEquals([list.shift(), list.shift(), list.shift()], [
    { found: true, value: 1 },
    { found: true, value: 2 },
    { found: false },
  ])

  const queue = new Queue<number>()
  queue.enqueue(1)
  queue.enqueue(2)
  assertEquals([queue.dequeue(), queue.dequeue(), queue.dequeue()], [
    { found: true, value: 1 },
    { found: true, value: 2 },
    { found: false },
  ])

  const stack = new Stack<number>()
  stack.push(1)
  stack.push(2)
  assertEquals([stack.pop(), stack.pop(), stack.pop()], [
    { found: true, value: 2 },
    { found: true, value: 1 },
    { found: false },
  ])

  const tree = new Tree('root')
  tree.root.add('child')
  assertEquals(tree.root.children.at(0)?.value, 'child')

  const graph = new Graph<string>()
  graph.addEdge('a', 'b')
  assertEquals(graph.neighbors('a'), ['b'])

  const heap = new Heap<number>()
  heap.push(3)
  heap.push(1)
  heap.push(2)
  assertEquals([heap.pop(), heap.pop(), heap.pop(), heap.pop()], [
    { found: true, value: 1 },
    { found: true, value: 2 },
    { found: true, value: 3 },
    { found: false },
  ])
})
