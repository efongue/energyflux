export type DispatchInput = {
  productionWh: number
  demandWh: number
  storedWh: number
  capacityWh: number
  gridConnected: boolean
}

export type DispatchResult = {
  servedWh: number
  unservedWh: number
  importedWh: number
  exportedWh: number
  curtailedWh: number
  storedWh: number
}

export function dispatch(input: DispatchInput): DispatchResult {
  const { productionWh, demandWh, storedWh, capacityWh, gridConnected } = input
  if (typeof gridConnected !== 'boolean') {
    throw new TypeError('gridConnected must be a boolean')
  }
  for (const [field, value] of Object.entries({ productionWh, demandWh, storedWh, capacityWh })) {
    if (!Number.isFinite(value) || value < 0) {
      throw new RangeError(`${field} must be a finite, non-negative number`)
    }
  }
  if (storedWh > capacityWh) throw new RangeError('storedWh exceeds capacityWh')

  const balance = productionWh - demandWh
  const charge = Math.min(Math.max(0, balance), capacityWh - storedWh)
  const discharge = Math.min(Math.max(0, -balance), storedWh)
  const excess = Math.max(0, balance - charge)
  const shortfall = Math.max(0, -balance - discharge)

  return {
    servedWh: gridConnected ? demandWh : Math.min(productionWh, demandWh) + discharge,
    unservedWh: gridConnected ? 0 : shortfall,
    importedWh: gridConnected ? shortfall : 0,
    exportedWh: gridConnected ? excess : 0,
    curtailedWh: gridConnected ? 0 : excess,
    storedWh: Math.min(capacityWh, storedWh + charge - discharge),
  }
}
