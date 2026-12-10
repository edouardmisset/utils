/** A singly linked list with append, prepend, and removal from the head. */
interface ListNode<T> {
  value: T
  next: ListNode<T> | undefined
}

/** A removal result that distinguishes an empty collection from a stored undefined value. */
export type RemovalResult<T> = { found: false } | { found: true; value: T }

/** A singly linked list supporting append, prepend, and head removal. */
export class SinglyLinkedList<T> {
  #head: ListNode<T> | undefined
  #tail: ListNode<T> | undefined
  /** Number of values in the list. */
  length = 0
  /** Adds a value to the end. */
  append(value: T): void {
    const node: ListNode<T> = { value, next: undefined }
    if (this.#tail) this.#tail.next = node
    else this.#head = node
    this.#tail = node
    this.length++
  }

  /** Adds a value to the beginning. */
  prepend(value: T): void {
    this.#head = { value, next: this.#head }
    if (!this.#tail) this.#tail = this.#head
    this.length++
  }

  /** Removes and returns the first value. */
  shift(): RemovalResult<T> {
    if (!this.#head) return { found: false }
    const { value } = this.#head
    this.#head = this.#head.next
    if (!this.#head) this.#tail = undefined
    this.length--
    return { found: true, value }
  }
}

/** A first-in, first-out collection. */
export class Queue<T> {
  #items = new SinglyLinkedList<T>()
  /** Adds a value at the back. */
  enqueue(value: T): void {
    this.#items.append(value)
  }
  /** Removes and returns the front value. */
  dequeue(): RemovalResult<T> {
    return this.#items.shift()
  }
  /** Number of queued values. */
  get size(): number {
    return this.#items.length
  }
}

/** A last-in, first-out collection. */
export class Stack<T> {
  #items: T[] = []
  /** Adds a value to the top. */
  push(value: T): void {
    this.#items.push(value)
  }
  /** Removes and returns the top value. */
  pop(): RemovalResult<T> {
    if (!this.#items.length) return { found: false }
    return { found: true, value: this.#items.pop() as T }
  }
  /** Number of stacked values. */
  get size(): number {
    return this.#items.length
  }
}

/** A tree node containing a value and child nodes. */
export class TreeNode<T> {
  /** Child nodes. */
  children: TreeNode<T>[] = []
  /** Creates a node with the given value. */
  constructor(public value: T) {}
  /** Creates and appends a child node. */
  add(value: T): TreeNode<T> {
    const child = new TreeNode(value)
    this.children.push(child)
    return child
  }
}

/** A tree with one root node. */
export class Tree<T> {
  /** The root node. */
  root: TreeNode<T>
  /** Creates a tree with the given root value. */
  constructor(value: T) {
    this.root = new TreeNode(value)
  }
}

/** A directed graph stored as adjacency sets. */
export class Graph<T> {
  #edges = new Map<T, Set<T>>()
  /** Adds a vertex if it does not exist. */
  addVertex(vertex: T): void {
    if (!this.#edges.has(vertex)) this.#edges.set(vertex, new Set())
  }
  /** Adds a directed edge, creating missing vertices. */
  addEdge(from: T, to: T): void {
    this.addVertex(from)
    this.addVertex(to)
    this.#edges.get(from)?.add(to)
  }
  /** Returns outgoing neighbors of a vertex. */
  neighbors(vertex: T): T[] {
    return [...(this.#edges.get(vertex) ?? [])]
  }
}

/** A min-heap. */
export class Heap<T> {
  #items: T[] = []
  /** Creates a min-heap ordered by the comparator. */
  constructor(
    private compare: (a: T, b: T) => number = (a, b) => Number(a) - Number(b),
  ) {}
  /** Number of values in the heap. */
  get size(): number {
    return this.#items.length
  }
  /** Inserts a value. */
  push(value: T): void {
    let i = this.#items.push(value) - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      const parent = this.#items[p] as T
      if (this.compare(parent, value) <= 0) break
      this.#items[i] = parent
      i = p
    }
    this.#items[i] = value
  }
  /** Removes and returns the minimum value. */
  pop(): RemovalResult<T> {
    if (!this.#items.length) return { found: false }
    const root = this.#items[0] as T
    const last = this.#items.pop() as T
    if (this.#items.length) {
      let i = 0
      while (2 * i + 1 < this.#items.length) {
        let c = 2 * i + 1
        if (
          c + 1 < this.#items.length &&
          this.compare(this.#items[c + 1] as T, this.#items[c] as T) < 0
        ) c++
        const child = this.#items[c] as T
        if (this.compare(last, child) <= 0) break
        this.#items[i] = child
        i = c
      }
      this.#items[i] = last
    }
    return { found: true, value: root }
  }
}
/** Adds a directed edge, creating missing vertices. */
/** Returns outgoing neighbors of a vertex. */
/** Number of values in the heap. */
/** Inserts a value. */
/** Removes and returns the minimum value. */
