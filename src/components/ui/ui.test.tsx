import { createRef } from "react"
import { fireEvent, render } from "@testing-library/react-native"

import { ThemeProvider } from "@/theme/context"
import { SakinaTamaguiProvider } from "@/theme/tamagui-provider"

import { AppButton, AppCard, AppText, AppTextField } from "./index"

jest.mock("react-native-keyboard-controller", () =>
  require("react-native-keyboard-controller/jest"),
)

it("applies Mizan defaults through the central layer and updates its theme", () => {
  const sample = (theme: "light" | "dark") => (
    <ThemeProvider initialContext={theme}>
      <SakinaTamaguiProvider>
        <AppCard testID="surface">
          <AppText language="en">Default copy</AppText>
          <AppButton language="en">Default action</AppButton>
        </AppCard>
      </SakinaTamaguiProvider>
    </ThemeProvider>
  )
  const view = render(sample("light"))
  expect(view.getByTestId("surface")).toHaveStyle({ backgroundColor: "#FFFFFF" })
  expect(view.getByText("Default copy")).toHaveStyle({
    fontFamily: "Inter_400Regular",
    fontSize: 16,
    lineHeight: 24,
  })
  expect(view.getByRole("button", { name: "Default action" })).toHaveStyle({
    backgroundColor: "#184E3F",
  })
  view.rerender(sample("dark"))
  expect(view.getByTestId("surface")).toHaveStyle({ backgroundColor: "#121A16" })
  expect(view.getByText("Default copy")).toHaveStyle({ color: "#EDF5F1" })
})

it("forwards input edits and a ref while applying Arabic typography and the error theme", () => {
  const changed = jest.fn()
  const ref = createRef<React.ComponentRef<typeof AppTextField>>()
  const view = render(
    <ThemeProvider>
      <SakinaTamaguiProvider>
        <AppTextField
          ref={ref}
          accessibilityLabel="Name"
          language="ar"
          error
          onChangeText={changed}
        />
      </SakinaTamaguiProvider>
    </ThemeProvider>,
  )
  const input = view.getByLabelText("Name")
  expect(input).toHaveStyle({
    fontFamily: "Tajawal_400Regular",
    fontSize: 16,
    lineHeight: 26,
    textAlign: "right",
  })
  fireEvent.changeText(input, "أحمد")
  expect(changed).toHaveBeenCalledWith("أحمد")
  expect(ref.current).not.toBeNull()
})
