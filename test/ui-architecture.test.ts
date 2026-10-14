const { inspectUiArchitecture } = require("../scripts/check-ui-architecture.js")

const inspect = (file: string, source: string, target?: string) =>
  inspectUiArchitecture(file, source, () => target)

test("rejects unprefixed reusable files, declarations and public aliases", () => {
  expect(inspect("src/components/Button.tsx", "export function Button() {}")).toHaveLength(2)
  expect(
    inspect("src/components/ui/index.ts", 'export { AppButton as Button } from "../AppButton"'),
  ).toHaveLength(1)
})

test("accepts App components, utilities and explicit library re-exports", () => {
  expect(inspect("src/components/AppButton.tsx", "export function AppButton() {}")).toEqual([])
  expect(
    inspect("src/components/AppScreen.tsx", "export const DEFAULT_BOTTOM_OFFSET = 50"),
  ).toEqual([])
  expect(
    inspect("src/components/ui/index.ts", 'export { View as AppView } from "@tamagui/core"'),
  ).toEqual([])
})

test("rejects library and relative implementation imports from application code", () => {
  expect(
    inspect("src/screens/Example.tsx", 'import { Button } from "@tamagui/button"'),
  ).toHaveLength(1)
  expect(
    inspect(
      "src/screens/Example.tsx",
      'import { AppButton } from "../components/AppButton"',
      "src/components/AppButton.tsx",
    ),
  ).toHaveLength(1)
  expect(
    inspect(
      "src/components/sakina/Example.tsx",
      'import { AppButton } from "../AppButton"',
      "src/components/AppButton.tsx",
    ),
  ).toHaveLength(1)
})

test("keeps Mizan design definitions independent of Tamagui", () => {
  expect(inspect("src/theme/mizan.ts", 'import { styled } from "@tamagui/core"')).toHaveLength(1)
})

test("allows the public layer, feature compositions and internal implementation imports", () => {
  expect(
    inspect(
      "src/screens/Example.tsx",
      'import { AppButton } from "@/components/ui"',
      "src/components/ui/index.ts",
    ),
  ).toEqual([])
  expect(
    inspect(
      "src/screens/Example.tsx",
      'import { SakinaStatusCard } from "@/components/sakina/SakinaStatusCard"',
      "src/components/sakina/SakinaStatusCard.tsx",
    ),
  ).toEqual([])
  expect(
    inspect(
      "src/components/AppButton.tsx",
      'import { AppText } from "./AppText"',
      "src/components/AppText.tsx",
    ),
  ).toEqual([])
  expect(
    inspect("src/theme/tamagui-provider.tsx", 'import { TamaguiProvider } from "@tamagui/core"'),
  ).toEqual([])
})
