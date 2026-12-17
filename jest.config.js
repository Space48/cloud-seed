/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "node",
  transform: {
    // Skips type-checking in tests: the generated provider bindings are too large to type-check per test run.
    "^.+\\.tsx?$": ["ts-jest", { isolatedModules: true }],
  },
  testPathIgnorePatterns: [".gen", "node_modules", "dist"],
};
