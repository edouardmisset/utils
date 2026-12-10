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
  assertEquals([list.shift(), list.shift(), list.shift()], [1, 2, undefined])

  const queue = new Queue<number>()
  queue.enqueue(1)
  queue.enqueue(2)
  assertEquals([queue.dequeue(), queue.dequeue(), queue.dequeue()], [
    1,
    2,
    undefined,
  ])

  const stack = new Stack<number>()
  stack.push(1)
  stack.push(2)
  assertEquals([stack.pop(), stack.pop(), stack.pop()], [2, 1, undefined])

  const tree = new Tree('root')
  tree.root.add('child')
  assertEquals(tree.root.children[0].value, 'child')

  const graph = new Graph<string>()
  graph.addEdge('a', 'b')
  assertEquals(graph.neighbors('a'), ['b'])

  const heap = new Heap<number>()
  heap.push(3)
  heap.push(1)
  heap.push(2)
  assertEquals([heap.pop(), heap.pop(), heap.pop(), heap.pop()], [
    1,
    2,
    3,
    undefined,
  ])
})
