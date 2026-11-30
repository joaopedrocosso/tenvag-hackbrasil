import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

const TS = ["**/*.{ts,tsx,mts,cts}"]

export default defineConfig([
  ...nextVitals,
  ...nextTs.map((c) => (c.files ? c : { ...c, files: TS })),
  globalIgnores([".next/**", "node_modules/**", "next-env.d.ts"]),
])
