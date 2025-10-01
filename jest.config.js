const { createDefaultPreset } = require("ts-jest");

const tsJestTransformCfg = createDefaultPreset().transform;

/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  testTimeout: 30000,
  setupFiles: ["./jest.setup.js"],
  transform: {
    "^.+\\.tsx?$": ["ts-jest", { isolatedModules: true }]
  },
  moduleFileExtensions: ["ts", "tsx", "js", "json", "node"],
  detectOpenHandles: true
};
