import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "coverage/**", "next-env.d.ts", "docs/**"]),
  {
    // Architectural boundary: UI code must never import server-only modules or drivers.
    files: ["src/components/**", "src/lib/**", "src/app/**/page.tsx", "src/app/**/layout.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/server/*", "**/server/*"],
              message: "UI code must not import server modules.",
            },
          ],
          paths: [
            { name: "mongoose", message: "Database access belongs in server modules." },
            { name: "pino", message: "Logging belongs in server modules." },
          ],
        },
      ],
    },
  },
]);
