import { existsSync, readdirSync } from 'node:fs'

import expo, { layerRules } from '@oneday/eslint-config/expo'

const features = existsSync('./src/features') ? readdirSync('./src/features') : []

const featureZones = features.map((feature) => ({
  target: `./src/features/${feature}`,
  from: features.filter((other) => other !== feature).map((other) => `./src/features/${other}`),
}))

const config = [
  ...expo,
  {
    rules: layerRules([
      { target: './src/shared', from: ['./src/features', './src/app'] },
      { target: './src/features', from: ['./src/app'] },
      ...featureZones,
    ]),
  },
]

export default config
