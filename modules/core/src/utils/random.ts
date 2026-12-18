/** The 64-bit PCG multiplier 6364136223846793005, split into 32-bit halves */
const MUL_HI = 0x5851f42d
const MUL_LO = 0x4c957f2d
const TWO_POW_32 = 0x100000000

/**
 * A deterministic PRNG producing exactly the same sequence as `Random` from the 'reliable-random'
 * package (a PCG variant), but using 32-bit integer arithmetic instead of BigInt, which is
 * more than an order of magnitude faster.
 */
export class Random {
  private hi = 0
  private lo = 0
  private incHi: number
  private incLo: number

  /** seeds are integers; they are taken modulo 2^64 */
  constructor(initState: number, initSequence = 0) {
    const seqLo = initSequence >>> 0
    const seqHi = Math.floor(initSequence / TWO_POW_32) >>> 0
    this.incLo = ((seqLo << 1) | 1) >>> 0
    this.incHi = ((seqHi << 1) | (seqLo >>> 31)) >>> 0
    this.next()
    this.add(Math.floor(initState / TWO_POW_32) >>> 0, initState >>> 0)
    this.next()
  }

  private add(hi: number, lo: number) {
    const sumLo = this.lo + lo
    this.lo = sumLo >>> 0
    this.hi = (this.hi + hi + (sumLo >= TWO_POW_32 ? 1 : 0)) >>> 0
  }

  /** returns a uniformly distributed unsigned 32-bit integer */
  next(): number {
    const hi = this.hi
    const lo = this.lo

    // state = state * MUL + inc  (mod 2^64)
    const a0 = lo & 0xffff
    const a1 = lo >>> 16
    const b0 = MUL_LO & 0xffff
    const b1 = MUL_LO >>> 16
    const p00 = a0 * b0
    const p01 = a0 * b1
    const p10 = a1 * b0
    const mid = (p00 >>> 16) + (p01 & 0xffff) + (p10 & 0xffff)
    this.lo = ((mid << 16) | (p00 & 0xffff)) >>> 0
    this.hi = (a1 * b1 + (p01 >>> 16) + (p10 >>> 16) + (mid >>> 16) + Math.imul(lo, MUL_HI) + Math.imul(hi, MUL_LO)) >>> 0
    this.add(this.incHi, this.incLo)

    // output, computed from the old state: x = ((old >> 18) ^ old) >> 27 has 37 bits;
    // the result is ((x >> rot) | (x << (rot ^ 31))) & 0xffffffff
    const tHi = hi ^ (hi >>> 18)
    const tLo = lo ^ ((lo >>> 18) | (hi << 14))
    const xLo = ((tLo >>> 27) | (tHi << 5)) >>> 0
    const xHi = tHi >>> 27
    const rot = hi >>> 27
    const right = rot === 0 ? xLo : (xLo >>> rot) | (xHi << (32 - rot))
    return (right | (xLo << (rot ^ 31))) >>> 0
  }

  /** returns a uniformly distributed integer r with 0 <= r < bound */
  randint(bound: number): number {
    if (bound > 0xffffffff) {
      throw new TypeError(`Bound too large: ${bound}`)
    }
    if (bound <= 0) {
      throw new TypeError(`Empty sample space for r: 0 ≤ r < ${bound}`)
    }
    const threshold = ((0xffffffff ^ bound) >>> 0) % bound
    for (;;) {
      const r = this.next()
      if (r >= threshold) return r % bound
    }
  }

  /** returns an approximately uniformly distributed number r with 0 <= r < 1 */
  random(): number {
    return this.next() / TWO_POW_32
  }
}

let generator: Random

// if max is an integer then returns random in the range [0, max-1]
export function randomInt(max: number): number {
  if (generator == null) {
    generator = new Random(0, 0)
  }

  return generator.randint(max)
}

export function initRandom(seed: number) {
  generator = new Random(seed, 0)
}

export function random(): number {
  if (generator == null) {
    generator = new Random(0, 0)
  }

  return generator.random()
}
