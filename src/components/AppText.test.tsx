import { View, ViewStyle } from "react-native"
import { NavigationContainer } from "@react-navigation/native"
import { render } from "@testing-library/react-native"

import { AppText } from "./AppText"
import { ThemeProvider } from "../theme/context"
import { SakinaTamaguiProvider } from "../theme/tamagui-provider"

function themed(children: React.ReactNode, initialContext?: "light" | "dark") {
  return (
    <ThemeProvider initialContext={initialContext}>
      <SakinaTamaguiProvider>{children}</SakinaTamaguiProvider>
    </ThemeProvider>
  )
}

/* This is an example component test using react-native-testing-library. For more
 * information on how to write your own, see the documentation here:
 * https://callstack.github.io/react-native-testing-library/ */
const testText = "Test string"

describe("Text", () => {
  it("renders canonical Arabic display typography in the light theme", () => {
    const { getByText } = render(
      themed(<AppText text="ميزان" variant="display-lg" language="ar" />, "light"),
    )
    expect(getByText("ميزان")).toHaveStyle({
      fontFamily: "Tajawal_700Bold",
      fontSize: 32,
      lineHeight: 44,
      color: "#0F1A15",
      direction: "rtl",
      writingDirection: "rtl",
      textAlign: "auto",
    })
  })

  it("should render the component", () => {
    const { getByText } = render(
      themed(
        <>
          <NavigationContainer>
            <AppText text={testText} />
          </NavigationContainer>
        </>,
      ),
    )
    expect(getByText(testText)).toBeDefined()
  })

  it("renders Latin numerals with dark theme typography and directional isolation", () => {
    const { getByText } = render(
      themed(<AppText text="00:44:12" variant="display-sm" language="en" numeric />, "dark"),
    )
    expect(getByText("\u206600:44:12\u2069")).toHaveStyle({
      fontFamily: "Inter_600SemiBold",
      fontSize: 24,
      lineHeight: 32,
      color: "#EDF5F1",
      direction: "ltr",
      textAlign: "auto",
      writingDirection: "ltr",
      fontVariant: ["tabular-nums"],
    })
  })

  it("keeps embedded English text LTR inside an RTL layout without requiring a typography variant", () => {
    const { getByText } = render(
      themed(
        <>
          <View style={$rtlContainer}>
            <AppText text="English example" language="en" />
          </View>
        </>,
      ),
    )
    expect(getByText("English example")).toHaveStyle({
      direction: "ltr",
      textAlign: "auto",
    })
  })
})

const $rtlContainer: ViewStyle = { direction: "rtl" }
