import assert from 'node:assert/strict'
import test from 'node:test'
import { dispatch } from '../src/core/dispatch.ts'

const base = { productionWh: 8, demandWh: 3, storedWh: 2, capacityWh: 5, gridConnected: true }

test('charge before exporting, then discharge before importing', () => {
  const day = dispatch(base)
  assert.deepEqual(day, {
    servedWh: 3, unservedWh: 0, importedWh: 0, exportedWh: 2, curtailedWh: 0, storedWh: 5,
  })
  const night = dispatch({ ...base, storedWh: day.storedWh, productionWh: 0, demandWh: 7 })
  assert.deepEqual(night, {
    servedWh: 7, unservedWh: 0, importedWh: 2, exportedWh: 0, curtailedWh: 0, storedWh: 0,
  })
})

test('an isolated system curtails excess and reports unmet demand', () => {
  const island = { ...base, gridConnected: false }
  assert.deepEqual(dispatch(island), {
    servedWh: 3, unservedWh: 0, importedWh: 0, exportedWh: 0, curtailedWh: 2, storedWh: 5,
  })
  assert.deepEqual(dispatch({ ...island, productionWh: 0.5 }), {
    servedWh: 2.5, unservedWh: 0.5, importedWh: 0, exportedWh: 0, curtailedWh: 0, storedWh: 0,
  })
})

test('conserves energy across empty, full and absent batteries', () => {
  const values = [0, 0.5, 1, 5]
  for (const gridConnected of [true, false]) {
    for (const capacityWh of values) {
      for (const storedWh of values.filter(n => n <= capacityWh)) {
        for (const productionWh of values) {
          for (const demandWh of values) {
            const out = dispatch({ gridConnected, capacityWh, storedWh, productionWh, demandWh })
            assert.ok(Object.values(out).every(n => n >= 0))
            assert.ok(out.storedWh <= capacityWh)
            assert.equal(out.servedWh + out.unservedWh, demandWh)
            assert.equal(productionWh + storedWh + out.importedWh,
              out.servedWh + out.storedWh + out.exportedWh + out.curtailedWh)
          }
        }
      }
    }
  }
})

test('rejects invalid quantities, overfilled storage and ambiguous grid flags', () => {
  for (const field of ['productionWh', 'demandWh', 'storedWh', 'capacityWh']) {
    for (const value of [-1, NaN, Infinity, '0', undefined]) {
      assert.throws(() => dispatch({ ...base, [field]: value }), RangeError)
    }
  }
  assert.throws(() => dispatch({ ...base, storedWh: 6 }), RangeError)
  assert.throws(() => dispatch({ ...base, gridConnected: 'false' }), TypeError)
})

test('partial cycles use stored energy before relying on the grid or shedding demand', () => {
  for (const gridConnected of [true, false]) {
    let storedWh = 0
    for (const [productionWh, demandWh, remainingWh] of [
      [3, 1, 2], [1, 1.5, 1.5], [2, 0, 3.5], [0.5, 4, 0],
    ]) {
      const flow = dispatch({ productionWh, demandWh, storedWh, capacityWh: 5, gridConnected })
      assert.deepEqual(flow, {
        servedWh: demandWh, unservedWh: 0, importedWh: 0, exportedWh: 0,
        curtailedWh: 0, storedWh: remainingWh,
      })
      storedWh = flow.storedWh
    }
  }
})
