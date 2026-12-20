# EnergyFlux

[Play EnergyFlux](https://energyflux.vercel.app) · [Simulation API](src/core/README.md) · [Contribute](CONTRIBUTING.md)

EnergyFlux is a French-language browser game about balancing a city's electricity supply. Click the central hub to generate energy, expand production and storage, then trade surplus on the market. The game began at an energy hackathon in 2026.

The game uses a small [TypeScript module](src/core/dispatch.ts) to calculate battery flow and how much demand can be met. You can run that calculation without React, a browser or a backend.

## Try the simulation

Use Node.js 24 and npm. From a fresh checkout, run

```sh
git clone https://github.com/efongue/energyflux.git
cd energyflux
node --input-type=module -e "import { dispatch } from './src/core/dispatch.ts'; console.log(dispatch({ productionWh: 100, demandWh: 800, storedWh: 500, capacityWh: 500, gridConnected: false }))"
```

A 500 Wh battery and 100 Wh of generation cover 600 Wh of an 800 Wh load. The remaining 200 Wh go unserved. Set `gridConnected` to `true` to import those 200 Wh.

The [complete example](src/core/example.mjs) starts with an empty battery and compares two modes.

| Interval | Production | Demand | Battery at end | Off grid | Connected |
| --- | ---: | ---: | ---: | --- | --- |
| Midday | 900 Wh | 300 Wh | 500 Wh | 100 Wh curtailed | 100 Wh exported |
| Evening | 100 Wh | 800 Wh | 0 Wh | 200 Wh unserved | 200 Wh imported |

## Run the game locally

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Each game tick represents one simulated minute. The game awards a bonus for positive net production even when energy enters storage. Keep that score separate from the module's physical exports when comparing scenarios.

## Use the module in another project

Run `npm run pack:core` after `npm ci`. This builds a local ESM archive with JavaScript, TypeScript declarations and the example. The package has no runtime dependencies. No registry account is required.

```sh
demo=$(mktemp -d)
npm install --prefix "$demo" ./efongue-energyflux-core-*.tgz
node "$demo/node_modules/@efongue/energyflux-core/example.mjs"
```

See the [API guide](src/core/README.md) for units, assumptions and input errors.

## License

The [MIT License](LICENSE) covers all original EnergyFlux code, including the game, simulation engine, examples, tests and build scripts.

Media assets are excluded from this grant. These include the soundtrack (MP3 and WAV), its composition notes, the SVG icon and other artwork. Obtain separate permission before redistributing them. Third-party components retain their own licenses.
