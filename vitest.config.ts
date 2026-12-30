import { defineConfig } from "vitest/config";

// Vitest covers the dependency-free, pure logic modules (anchor re-anchoring,
// viewport clamping, feed metadata, …). They run in a plain node environment —
// React component files are deliberately excluded; they would need a DOM.
export default defineConfig({
  test: {
    include: ["src/lib/**/*.test.ts"],
    environment: "node",
  },
});
