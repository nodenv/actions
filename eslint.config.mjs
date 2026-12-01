import { defineConfig, globalIgnores } from 'eslint/config'
import neostandard from 'neostandard'

export default defineConfig([
  globalIgnores(['*/dist/']),
  neostandard({
    noStyle: true, // compat with prettier
  }),
])
