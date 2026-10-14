import { useState } from "react"
import { fireEvent, render } from "@testing-library/react-native"

import { ThemeProvider } from "@/theme/context"
import { SakinaTamaguiProvider } from "@/theme/tamagui-provider"

import { AppCheckbox } from "./AppCheckbox"
import { AppSwitch } from "./AppSwitch"

function Sample({ disabled = false }: { disabled?: boolean }) {
  const [checked, setChecked] = useState(false)
  return (
    <AppSwitch
      accessibilityLabel="Automation"
      checked={checked}
      onCheckedChange={setChecked}
      disabled={disabled}
    />
  )
}

function themed(children: React.ReactNode) {
  return (
    <ThemeProvider initialContext="dark">
      <SakinaTamaguiProvider>{children}</SakinaTamaguiProvider>
    </ThemeProvider>
  )
}

it("lets the switch own its checked semantics and controlled interaction", () => {
  const view = render(themed(<Sample />))
  fireEvent.press(view.getByRole("switch", { name: "Automation", checked: false }))
  expect(view.getByRole("switch", { name: "Automation", checked: true })).toBeOnTheScreen()
})

it("prevents a disabled switch from changing", () => {
  const view = render(themed(<Sample disabled />))
  fireEvent.press(view.getByRole("switch", { name: "Automation", checked: false }))
  expect(
    view.getByRole("switch", { name: "Automation", checked: false, disabled: true }),
  ).toBeOnTheScreen()
})

it("supports the checkbox's uncontrolled state through the library", () => {
  const onCheckedChange = jest.fn()
  const view = render(
    themed(
      <AppCheckbox accessibilityLabel="Accept" defaultChecked onCheckedChange={onCheckedChange} />,
    ),
  )
  fireEvent.press(view.getByRole("checkbox", { name: "Accept", checked: true }))
  expect(view.getByRole("checkbox", { name: "Accept", checked: false })).toBeOnTheScreen()
  expect(onCheckedChange).toHaveBeenCalledWith(false)
})

it("keeps an uncontrolled switch's checked state and callback in agreement", () => {
  const changed = jest.fn()
  const view = render(
    themed(
      <AppSwitch
        accessibilityLabel="Example"
        defaultChecked
        onCheckedChange={changed}
        layoutDirection="rtl"
      />,
    ),
  )
  fireEvent.press(view.getByRole("switch", { name: "Example", checked: true }))
  expect(view.getByRole("switch", { name: "Example", checked: false })).toBeOnTheScreen()
  expect(changed).toHaveBeenCalledWith(false)
})
