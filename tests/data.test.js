import test from 'node:test'
import assert from 'node:assert/strict'
import { COUNT, seed, transition, distribution, matches, buildings, debounce, throttle } from '../src/data.js'
const epoch = Date.UTC(2026, 11, 22)
test('120,000 rows are ordered with valid categories, buildings and state-dependent scores', () => {
  let last = Infinity
  for (let i = 0; i < COUNT; i++) {
    const r = seed(i, epoch)
    assert.equal(r.id, COUNT - i)
    assert.ok(r.time < last)
    assert.ok(r.cat >= 0 && r.cat < 6)
    assert.ok(buildings(r.park).includes(r.building))
    assert.ok(r.state === 4 ? r.stars >= 1 && r.stars <= 5 : r.stars === 0)
    last = r.time
  }
})
test('filter supports 0 as a real option and exclusive upper date bounds', () => {
  const a = seed(0, epoch)
  assert.equal(matches(a, { cat: 0, key: 'vegetarian', park: 0, from: a.time }), true)
  assert.equal(matches(a, { cat: 1 }), false)
  assert.equal(matches(a, { state: 0 }), false)
  assert.equal(matches(a, { to: a.time }), false)
  assert.equal(matches(a, { key: '素食' }), true)
})
test('only the author can advance a replied record', () => {
  const r = seed(6, epoch)
  assert.throws(() => transition(seed(1, epoch), 'confirm'))
  assert.throws(() => transition(r, 'rate', 5))
  assert.equal(transition(r, 'confirm').state, 3)
  assert.equal(r.state, 2)
})
test('low ratings require a reason, duplicates are rejected', () => {
  const r = seed(5, epoch)
  for (const stars of [0, 1, 2, 6, 2.5]) assert.throws(() => transition(r, 'rate', stars, ' '))
  const done = transition(r, 'rate', 2, ' Slow response ')
  assert.equal(done.note, 'Slow response')
  assert.equal(done.stars, 2)
  assert.throws(() => transition(done, 'rate', 4))
  assert.equal(transition(r, 'rate', 3).state, 4)
})
test('unrated submissions never enter the denominator', () => {
  const r = distribution([{ stars: 0 }, { stars: 5 }, { stars: 1 }, { stars: 5 }])
  assert.deepEqual(r.counts, [2, 0, 0, 0, 1])
  assert.equal(r.avg, '3.67')
  assert.equal(distribution([]).avg, '—')
})
test('debounce keeps latest value and scroll throttling coalesces events', async () => {
  let keys = [],
    count = 0
  const send = debounce((x) => keys.push(x), 10),
    more = throttle(() => count++, 10)
  for (let i = 0; i < 6; i++) {
    send(i)
    more()
  }
  await new Promise((done) => setTimeout(done, 40))
  assert.deepEqual(keys, [5])
  assert.equal(count, 1)
})
