// we always make sure 'react-native' gets included first
// eslint-disable-next-line no-restricted-imports
import * as ReactNative from "react-native"

import mockFile from "./mockFile"

// libraries to mock
jest.spyOn(ReactNative.Image, "resolveAssetSource").mockImplementation(() => mockFile)
jest.spyOn(ReactNative.Image, "getSize").mockImplementation((_uri, success) => success(100, 100))

jest.mock("i18next", () => ({
  isInitialized: true,
  language: "en",
  t: (key: string, options: { lng?: string } = {}) => {
    const translations = {
      en: require("../src/i18n/en").default,
      ar: require("../src/i18n/ar").default,
    }
    const locale = options.lng?.split("-")[0] === "ar" ? "ar" : "en"
    const keyPath = key.includes(":")
      ? [key.slice(0, key.indexOf(":")), ...key.slice(key.indexOf(":") + 1).split(".")]
      : key.split(".")
    const value = keyPath.reduce<unknown>((current, part) => {
      if (!current || typeof current !== "object") return undefined
      return (current as Record<string, unknown>)[part]
    }, translations[locale])
    return typeof value === "string" ? value : key
  },
  translate: (key: string) => key,
}))

jest.mock("expo-localization", () => ({
  ...jest.requireActual("expo-localization"),
  getLocales: () => [{ languageTag: "en-US", textDirection: "ltr" }],
}))

jest.mock("../src/i18n/index.ts", () => ({
  i18n: {
    isInitialized: true,
    language: "en",
    t: (key: string, params: Record<string, string>) => {
      return `${key} ${JSON.stringify(params)}`
    },
    numberToCurrency: jest.fn(),
  },
}))

declare const tron // eslint-disable-line @typescript-eslint/no-unused-vars

declare global {
  let __TEST__: boolean
}
