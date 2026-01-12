import viteTsConfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [viteTsConfigPaths()],
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts", "src/lib/**/*.test.ts", "src/features/**/*.test.ts"],
  },
});
