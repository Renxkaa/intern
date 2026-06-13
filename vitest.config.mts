import { defineVitestConfig } from "@nuxt/test-utils/config";

export default defineVitestConfig({
  test: {
    environment: "nuxt",
    globals: true,
    coverage: {
      reportsDirectory: "coverage",
      provider: "v8",
      reporter: ["lcov"],
    },
  },
});
