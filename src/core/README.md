# EnergyFlux Core

Compute one interval of an electricity balance. The caller chooses the interval length. Convert power to energy first. For example, 2 kW over 15 minutes supplies 500 Wh.

```ts
import { dispatch, type DispatchInput } from '@efongue/energyflux-core'

const evening: DispatchInput = {
  productionWh: 100,
  demandWh: 800,
  storedWh: 500,
  capacityWh: 500,
  gridConnected: false,
}

const result = dispatch(evening)
console.log(result.servedWh, result.unservedWh) // 600 200
```

Pass the returned `storedWh` into the next call. The function keeps no internal state. See [example.mjs](https://github.com/efongue/energyflux/blob/main/src/core/example.mjs) for a complete sequence and the [repository guide](https://github.com/efongue/energyflux#use-the-module-in-another-project) for installation.

## Dispatch rules

1. Production serves demand first.
2. Surplus charges the battery up to capacity. The grid takes the rest as `exportedWh`. An isolated system discards it as `curtailedWh`.
3. When demand exceeds production, the battery supplies the deficit until empty. A connected system imports the remainder as `importedWh`. An isolated system records it as `unservedWh`.

All energy fields must be finite, nonnegative numbers. The starting charge cannot exceed capacity. Invalid energy values raise a `RangeError`. The grid flag must be a boolean or the function raises a `TypeError`.

For each step, served plus unserved energy equals demand. Starting storage plus production and imports equals ending storage plus served, exported and curtailed energy. Allow for floating-point rounding when using fractional Wh.

The model assumes lossless storage, unlimited charge and discharge rates, and unlimited grid exchange when connected. It omits network constraints, tariffs and battery aging. Use it for teaching and game prototypes.

## License

The simulation code and example are available under the [MIT License](LICENSE). The package contains no game media.
