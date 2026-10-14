/** @type {import('@jest/types').Config.ProjectConfig} */
module.exports = {
  preset: "jest-expo",
  setupFiles: ["<rootDir>/test/setup.ts"],
  transformIgnorePatterns: [
    "node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation/.*|@expo-google-fonts/.*|expo(nent)?|@expo(nent)?/.*|@tamagui/.*))",
  ],
}
