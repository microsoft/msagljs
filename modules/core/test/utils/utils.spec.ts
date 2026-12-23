import {removeFromArray} from '../../src/utils/setOperations'
import {Random} from '../../src/utils/random'

test('remove from array', () => {
  const arr = ['a', 'b', 'c']
  const t = 'b'
  removeFromArray(arr, t)
  expect(arr.length).toBe(2)
})

test('Random reproduces the sequences of the reliable-random PCG', () => {
  // the expected values were produced by Random from the 'reliable-random' package, which this class replaces
  const expected = new Map<number, number[]>([
    [0, [144, 246, 475, 264, 0.11804458778351545, 1778035478]],
    [3, [985, 702, 420, 818, 0.8727526522707194, 2836814717]],
    [123456789, [588, 510, 287, 546, 0.966905890731141, 4081962071]],
  ])
  for (const [seed, values] of expected) {
    const r = new Random(seed, 0)
    const actual = [r.randint(1000), r.randint(1000), r.randint(1000), r.randint(1000), r.random(), r.randint(4294967295)]
    expect(actual).toEqual(values)
  }
})
