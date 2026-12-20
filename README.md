# EnergyFlux

**How much of a city's evening demand can a battery cover after sunset?** Play with the grid in your browser or test your own numbers with the TypeScript engine.

[Play in French](https://energyflux.vercel.app) · [Watch the grid in motion](docs/grid.gif) · [Explore the API](src/core/README.md) · [Contribute](CONTRIBUTING.md)

[![EnergyFlux demo showing generators, battery storage and electricity flowing to the city](docs/demo.png)](https://energyflux.vercel.app)

## Start with the grid

Choose **Mode Démo** to watch energy move between generators, storage and consumers. In **Mode Jeu**, click **Nœud central** to generate 10 Wh, then choose **Vendre le surplus** to sell your first charge.

EnergyFlux started at a 2026 energy hackathon. The game uses React and PixiJS. Its [simulation engine](src/core/dispatch.ts) runs independently with no runtime dependencies.

## Try the simulation

Install the [v0.1.0 release](https://github.com/efongue/energyflux/releases/tag/v0.1.0) in a Node.js project.

```sh
npm install https://github.com/efongue/energyflux/releases/download/v0.1.0/efongue-energyflux-core-0.1.0.tgz
```

Save this as `evening.mjs` and run `node evening.mjs`.

```js
import { dispatch } from '@efongue/energyflux-core'

const evening = dispatch({
  productionWh: 100,
  demandWh: 800,
  storedWh: 500,
  capacityWh: 500,
  gridConnected: false,
})

console.log(evening.servedWh, evening.unservedWh) // 600 200
```

A 500 Wh battery and 100 Wh of generation cover 600 Wh of an 800 Wh load. The remaining 200 Wh go unserved. Set `gridConnected` to `true` to import those 200 Wh.

The [complete example](src/core/example.mjs) starts with an empty battery and compares two modes.

| Interval | Production | Demand | Battery at end | Off grid | Connected |
| --- | ---: | ---: | ---: | --- | --- |
| Midday | 900 Wh | 300 Wh | 500 Wh | 100 Wh curtailed | 100 Wh exported |
| Evening | 100 Wh | 800 Wh | 0 Wh | 200 Wh unserved | 200 Wh imported |

## Run the game locally

Use Node.js 24 and npm.

```sh
git clone https://github.com/efongue/energyflux.git
cd energyflux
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
