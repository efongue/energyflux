import assert from 'node:assert/strict'
import { dispatch } from '@efongue/energyflux-core'

const profile = [
  { productionWh: 900, demandWh: 300 },
  { productionWh: 100, demandWh: 800 },
]

for (const gridConnected of [false, true]) {
  let storedWh = 0
  const rows = profile.map(interval => {
    const result = dispatch({ ...interval, capacityWh: 500, storedWh, gridConnected })
    storedWh = result.storedWh
    return result
  })

  assert.equal(rows[0].storedWh, 500)
  assert.equal(rows[0].exportedWh, gridConnected ? 100 : 0)
  assert.equal(rows[0].curtailedWh, gridConnected ? 0 : 100)
  assert.equal(rows[1].storedWh, 0)
  assert.equal(rows[1].importedWh, gridConnected ? 200 : 0)
  assert.equal(rows[1].unservedWh, gridConnected ? 0 : 200)
  console.log(gridConnected ? 'Grid connected' : 'Off grid')
  console.table(rows)
}
