import { Text as TamaguiText } from "@tamagui/core"
import { render } from "@testing-library/react-native"

import { ThemeProvider } from "./context"
import { SakinaTamaguiProvider } from "./tamagui-provider"

describe("Tamagui theme propagation", () => {
  it("updates a Tamagui token consumer when Sakina changes light/dark preference", () => {
    const view = render(
      <ThemeProvider initialContext="light">
        <SakinaTamaguiProvider>
          <TamaguiText color="$mizanTextPrimary">Mapped Mizan text</TamaguiText>
        </SakinaTamaguiProvider>
      </ThemeProvider>,
    )

    expect(view.getByText("Mapped Mizan text")).toHaveStyle({ color: "#0F1A15" })

    view.rerender(
      <ThemeProvider initialContext="dark">
        <SakinaTamaguiProvider>
          <TamaguiText color="$mizanTextPrimary">Mapped Mizan text</TamaguiText>
        </SakinaTamaguiProvider>
      </ThemeProvider>,
    )

    expect(view.getByText("Mapped Mizan text")).toHaveStyle({ color: "#EDF5F1" })
  })
})
