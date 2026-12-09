// Gesture handler, reanimated and worklets need native runtimes: unit tests use light mocks.
jest.mock("react-native-gesture-handler", () =>
  jest.requireActual("./mocks/reactNativeGestureHandler")
)
jest.mock("react-native-reanimated", () =>
  jest.requireActual("./mocks/reactNativeReanimated")
)
jest.mock("react-native-worklets", () =>
  jest.requireActual("./mocks/reactNativeWorklets")
)
jest.mock("@react-native-vector-icons/fontawesome-free-solid/static", () =>
  jest.requireActual("./mocks/fontAwesomeFreeSolid")
)
