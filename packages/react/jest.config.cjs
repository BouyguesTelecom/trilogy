module.exports = {
  preset: "jest-expo",
  setupFiles: ["<rootDir>/tests/setup.native.ts"],
  testMatch: ["<rootDir>/src/components/**/*.native.test.[jt]s?(x)"],
  moduleFileExtensions: [
    "native.tsx",
    "native.ts",
    "tsx",
    "ts",
    "native.js",
    "js",
    "json",
    "node",
  ],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "^@trilogy-react/theme$": "<rootDir>/src/constants/theme/index.ts",
    "^@trilogy-react/theme$": "<rootDir>/../../apps/cross-app/theme.tsx",
    "^lucide-react-native$":
      "<rootDir>/node_modules/lucide-react-native/dist/cjs/lucide-react-native.js",
  },
  collectCoverageFrom: ["src/components/**/*.native.tsx"],
  coverageDirectory: "<rootDir>/coverage/native",
  coverageReporters: ["text", "html"],
}
