# Contributing to EnergyFlux

Issues and pull requests are welcome in French or English.

For a simulation bug, include the five inputs to `dispatch`, the result you expected and the result you got. For a game bug, include the browser, screen size, game mode and steps to reproduce it. Remove personal data from screenshots.

Use Node.js 24. Create a branch from `main`, then run

```sh
npm ci
npm test
npm run lint
npm run build
npm run pack:core
```

Keep energy calculations in [dispatch.ts](src/core/dispatch.ts) and game economy rules in [EnergyControlTower.tsx](src/components/EnergyControlTower.tsx). Add a regression case in [the test suite](test/dispatch.test.mjs) when changing dispatch behavior. For example, check the last interval before a battery fills or empties.

In your pull request, describe the user-visible change and the checks you ran. For layout changes, include desktop and mobile screenshots.
