import { fireEvent, render, userEvent } from "@testing-library/react-native"

import { ThemeProvider } from "@/theme/context"
import { SakinaTamaguiProvider } from "@/theme/tamagui-provider"

import { AppPressableIcon } from "./AppIcon"

it("shows and clears pressed feedback on an icon action", () => {
  const pressed = jest.fn()
  const view = render(
    <ThemeProvider initialContext="light">
      <SakinaTamaguiProvider>
        <AppPressableIcon icon="settings" accessibilityLabel="Settings" onPress={pressed} />
      </SakinaTamaguiProvider>
    </ThemeProvider>,
  )
  const action = view.getByRole("button", { name: "Settings" })
  const event = { persist: jest.fn(), currentTarget: 1, nativeEvent: { target: 1 } }
  fireEvent(action, "responderGrant", event)
  expect(action).toHaveStyle({ backgroundColor: "#E8EFEA" })
  fireEvent(action, "responderRelease", event)
  expect(action).toHaveStyle({ backgroundColor: "transparent" })
  expect(pressed).toHaveBeenCalledTimes(1)
})

it("visibly disables an icon action and prevents activation", async () => {
  const pressed = jest.fn()
  const view = render(
    <ThemeProvider initialContext="dark">
      <SakinaTamaguiProvider>
        <AppPressableIcon
          icon="settings"
          accessibilityLabel="Settings"
          disabled
          onPress={pressed}
        />
      </SakinaTamaguiProvider>
    </ThemeProvider>,
  )
  const action = view.getByRole("button", { name: "Settings", disabled: true })
  expect(action).toHaveStyle({ opacity: 0.5 })
  await userEvent.press(action)
  expect(pressed).not.toHaveBeenCalled()
})

it("renders a visible keyboard focus indicator for icon actions", () => {
  const view = render(
    <ThemeProvider initialContext="dark">
      <SakinaTamaguiProvider>
        <AppPressableIcon icon="settings" accessibilityLabel="Settings" />
      </SakinaTamaguiProvider>
    </ThemeProvider>,
  )
  const action = view.getByRole("button", { name: "Settings" })
  fireEvent(action, "focus", { nativeEvent: {} })
  expect(action).toHaveStyle({
    outlineColor: "#34D399",
    outlineWidth: 2,
    outlineStyle: "solid",
  })
})
