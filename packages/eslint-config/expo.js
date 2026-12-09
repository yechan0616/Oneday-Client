import expoConfig from 'eslint-config-expo/flat.js'
import prettier from 'eslint-config-prettier'

import { declarationOverrides, sharedRules } from './base.js'

export { layerRules } from './base.js'

const config = [
  ...expoConfig,
  { files: ['**/*.ts', '**/*.tsx'], rules: sharedRules },
  declarationOverrides,
  prettier,
  { ignores: ['.expo/', '.turbo/', 'node_modules/', 'dist/', 'expo-env.d.ts'] },
]

export default config
