import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { fireEvent, render } from "@testing-library/react-native"
import { SafeAreaProvider } from "react-native-safe-area-context"

import { AppText } from "@/components/AppText"
import { ThemeProvider } from "@/theme/context"
import { useAppTheme } from "@/theme/context"
import { SakinaTamaguiProvider } from "@/theme/tamagui-provider"
import { storage } from "@/utils/storage"

import { MizanReviewScreen } from "./MizanReviewScreen"

jest.mock("react-native-keyboard-controller", () =>
  require("react-native-keyboard-controller/jest"),
)
jest.mock(
  "react-native-safe-area-context",
  () => require("react-native-safe-area-context/jest/mock").default,
)

const Stack = createNativeStackNavigator()

beforeEach(() => storage.clearAll())

it("lets reviewers change direction and run/reset visibly labeled examples", () => {
  const { getByRole, getByText } = render(
    <ThemeProvider>
      <SakinaTamaguiProvider>
        <NavigationContainer>
          <SafeAreaProvider>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Mizan" component={MizanReviewScreen} />
            </Stack.Navigator>
          </SafeAreaProvider>
        </NavigationContainer>
      </SakinaTamaguiProvider>
    </ThemeProvider>,
  )
  expect(getByText("مراجعة ميزان")).toBeOnTheScreen()
  expect(getByRole("button", { name: "العربية · RTL", selected: true })).toBeOnTheScreen()
  fireEvent.press(getByRole("button", { name: "English · LTR" }))
  expect(getByText("Mizan review")).toHaveStyle({
    direction: "ltr",
    textAlign: "auto",
    writingDirection: "ltr",
    fontFamily: "Inter_600SemiBold",
  })
  expect(
    getByText("Presentation examples only. Actions change this example, not device settings."),
  ).toBeOnTheScreen()
  expect(getByRole("button", { name: "Reset example", disabled: true })).toBeOnTheScreen()
  fireEvent.press(getByRole("button", { name: "Run example" }))
  expect(getByText("Example complete")).toBeOnTheScreen()
  fireEvent.press(getByRole("button", { name: "Reset example", disabled: false }))
  expect(getByText("Example ready")).toBeOnTheScreen()
  fireEvent.press(getByRole("button", { name: "العربية · RTL" }))
  expect(getByText("مراجعة ميزان")).toHaveStyle({
    direction: "rtl",
    textAlign: "auto",
    writingDirection: "rtl",
    fontFamily: "Tajawal_700Bold",
  })
})

function NavigationSample() {
  const { navigationTheme } = useAppTheme()
  return (
    <AppText
      text="Navigation surface"
      style={{
        backgroundColor: navigationTheme.colors.background,
        color: navigationTheme.colors.text,
        borderColor: navigationTheme.colors.border,
      }}
    />
  )
}

it("resolves light/dark review and navigation surfaces together through the provider", () => {
  const { getByRole, getByText } = render(
    <ThemeProvider>
      <SakinaTamaguiProvider>
        <NavigationContainer>
          <SafeAreaProvider>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Mizan">
                {() => (
                  <>
                    <MizanReviewScreen />
                    <NavigationSample />
                  </>
                )}
              </Stack.Screen>
            </Stack.Navigator>
          </SafeAreaProvider>
        </NavigationContainer>
      </SakinaTamaguiProvider>
    </ThemeProvider>,
  )
  fireEvent.press(getByRole("button", { name: "English · LTR" }))
  expect(getByRole("button", { name: "System theme", selected: true })).toBeOnTheScreen()
  fireEvent.press(getByRole("button", { name: "Dark" }))
  expect(getByRole("button", { name: "Dark", selected: true })).toHaveStyle({
    backgroundColor: "#34D399",
  })
  expect(getByRole("button", { name: "System theme", selected: false })).toBeOnTheScreen()
  expect(getByText("Mizan review")).toHaveStyle({ color: "#EDF5F1" })
  expect(getByText("Navigation surface")).toHaveStyle({
    backgroundColor: "#0A100D",
    color: "#EDF5F1",
    borderColor: "#1E2B25",
  })
  fireEvent.press(getByRole("button", { name: "System theme" }))
  expect(getByRole("button", { name: "System theme", selected: true })).toBeOnTheScreen()
  expect(getByText("Navigation surface")).toHaveStyle({
    backgroundColor: "#F8FAF9",
    color: "#0F1A15",
    borderColor: "#E5EBE7",
  })
  fireEvent.press(getByRole("button", { name: "Light" }))
  expect(getByText("Navigation surface")).toHaveStyle({
    backgroundColor: "#F8FAF9",
    color: "#0F1A15",
    borderColor: "#E5EBE7",
  })
})

it("demonstrates accessible settings defaults, retained continuation value, and next-session guidance", () => {
  const { getAllByText, getByLabelText, getByRole, getByText, queryByText } = render(
    <ThemeProvider>
      <SakinaTamaguiProvider>
        <NavigationContainer>
          <SafeAreaProvider>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Mizan" component={MizanReviewScreen} />
            </Stack.Navigator>
          </SafeAreaProvider>
        </NavigationContainer>
      </SakinaTamaguiProvider>
    </ThemeProvider>,
  )

  expect(getByRole("switch", { name: "الأتمتة", checked: false })).toBeOnTheScreen()
  expect(
    getByRole("switch", { name: "الإسكات خارج نوافذ الصلاة", checked: true }),
  ).toBeOnTheScreen()
  fireEvent.press(getByRole("switch", { name: "الإسكات خارج نوافذ الصلاة" }))
  expect(
    getByRole("switch", { name: "الإسكات خارج نوافذ الصلاة", checked: false }),
  ).toBeOnTheScreen()
  fireEvent.press(getByRole("switch", { name: "الإسكات خارج نوافذ الصلاة" }))
  expect(
    getByRole("switch", { name: "الإسكات خارج نوافذ الصلاة", checked: true }),
  ).toBeOnTheScreen()

  fireEvent.press(getByRole("button", { name: "English · LTR" }))

  expect(getByRole("switch", { name: "Automation", checked: false })).toBeOnTheScreen()
  expect(
    getByRole("switch", { name: "Silence outside prayer windows", checked: true }),
  ).toBeOnTheScreen()
  expect(
    getByRole("switch", { name: "Continue silencing after the prayer window closes" }).props,
  ).toMatchObject({ accessibilityState: { checked: true, disabled: true } })
  expect(
    getByText("Inactive while Silence outside prayer windows is on. Your preference is retained."),
  ).toBeOnTheScreen()
  expect(getByRole("switch", { name: "Start on Device Boot", checked: false })).toBeOnTheScreen()
  expect(getAllByText("Applies next session", { exact: true })).toHaveLength(5)
  expect(getByLabelText("Maximum session duration: 60 min")).toBeOnTheScreen()

  fireEvent.press(getByRole("switch", { name: "Silence outside prayer windows" }))

  expect(
    getByRole("switch", { name: "Continue silencing after the prayer window closes" }).props,
  ).toMatchObject({ accessibilityState: { checked: true, disabled: false } })
  expect(
    queryByText(
      "Inactive while Silence outside prayer windows is on. Your preference is retained.",
    ),
  ).toBeNull()

  fireEvent.press(getByRole("switch", { name: "Automation" }))
  expect(
    getByText("Turning automation off or selecting Stop ends the current session immediately."),
  ).toBeOnTheScreen()
  fireEvent.press(getByRole("button", { name: "Increase maximum session duration" }))
  expect(getByLabelText("Maximum session duration: 65 min")).toBeOnTheScreen()

  for (let step = 0; step < 23; step += 1) {
    fireEvent.press(getByRole("button", { name: "Increase maximum session duration" }))
  }
  expect(getByLabelText("Maximum session duration: 180 min")).toBeOnTheScreen()
  expect(
    getByRole("button", { name: "Increase maximum session duration", disabled: true }),
  ).toBeOnTheScreen()

  for (let step = 0; step < 32; step += 1) {
    fireEvent.press(getByRole("button", { name: "Decrease maximum session duration" }))
  }
  expect(getByLabelText("Maximum session duration: 20 min")).toBeOnTheScreen()
  expect(
    getByRole("button", { name: "Decrease maximum session duration", disabled: true }),
  ).toBeOnTheScreen()
})

it("shows editable prayer activation windows and distinguishes unavailable prayer data", () => {
  const { getAllByText, getByLabelText, getByRole, getByText } = render(
    <ThemeProvider>
      <SakinaTamaguiProvider>
        <NavigationContainer>
          <SafeAreaProvider>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Mizan" component={MizanReviewScreen} />
            </Stack.Navigator>
          </SafeAreaProvider>
        </NavigationContainer>
      </SakinaTamaguiProvider>
    </ThemeProvider>,
  )

  fireEvent.press(getByRole("button", { name: "English · LTR" }))
  expect(getByText("Prayer activation windows")).toBeOnTheScreen()
  expect(getByText("Valid prayer data · example current window")).toBeOnTheScreen()
  expect(getByText("Example current prayer window")).toBeOnTheScreen()
  expect(getByText("Window start")).toBeOnTheScreen()
  expect(getByText("Window end")).toBeOnTheScreen()
  expect(getByText("Unavailable prayer data")).toBeOnTheScreen()
  expect(getByLabelText("Window start: 15:07")).toBeOnTheScreen()
  expect(getByLabelText("Local prayer time · example: 15:22")).toBeOnTheScreen()
  expect(getByLabelText("Window end: 16:07")).toBeOnTheScreen()
  expect(getByLabelText("Example local timezone: UTC+03:00")).toBeOnTheScreen()
  expect(getByText("No city selection required")).toBeOnTheScreen()
  expect(
    getByText(
      "Mosque-presence mode does not require prayer-time data. Prayer-window-filtered mode does.",
    ),
  ).toBeOnTheScreen()
  expect(
    getByText(
      "A prayer activation window filters when a session may begin; maximum session duration limits how long one session may last. Departure can end it sooner.",
    ),
  ).toBeOnTheScreen()
  expect(getByText("Local prayer times and timezone · examples only")).toBeOnTheScreen()

  expect(getByLabelText("ordinary prayer before offset: 15 min")).toBeOnTheScreen()
  expect(getByLabelText("ordinary prayer after offset: 45 min")).toBeOnTheScreen()
  expect(getByLabelText("Friday before offset: 30 min")).toBeOnTheScreen()
  expect(getByLabelText("Friday after offset: 60 min")).toBeOnTheScreen()
  expect(getByText("On Friday, this window replaces the ordinary Dhuhr window.")).toBeOnTheScreen()

  fireEvent.press(getByRole("button", { name: "Increase ordinary prayer before offset" }))
  expect(getByLabelText("ordinary prayer before offset: 20 min")).toBeOnTheScreen()
  for (let step = 0; step < 20; step += 1) {
    fireEvent.press(getByRole("button", { name: "Increase ordinary prayer before offset" }))
  }
  expect(getByLabelText("ordinary prayer before offset: 120 min")).toBeOnTheScreen()
  expect(
    getByRole("button", { name: "Increase ordinary prayer before offset", disabled: true }),
  ).toBeOnTheScreen()
  expect(getByLabelText("Friday before offset: 30 min")).toBeOnTheScreen()
  expect(getAllByText("Applies next session", { exact: true })).toHaveLength(5)

  fireEvent.press(getByRole("button", { name: "Decrease Friday after offset" }))
  expect(getByLabelText("Friday after offset: 55 min")).toBeOnTheScreen()
  for (let step = 0; step < 11; step += 1) {
    fireEvent.press(getByRole("button", { name: "Decrease Friday after offset" }))
  }
  expect(getByLabelText("Friday after offset: 0 min")).toBeOnTheScreen()
  expect(
    getByRole("button", { name: "Decrease Friday after offset", disabled: true }),
  ).toBeOnTheScreen()

  fireEvent.press(getByRole("button", { name: "العربية · RTL" }))
  expect(getByText("نوافذ تفعيل الصلاة")).toHaveStyle({
    direction: "rtl",
    textAlign: "auto",
    writingDirection: "rtl",
  })
  expect(getByText("بيانات الصلاة غير متاحة")).toBeOnTheScreen()
  expect(getByRole("button", { name: /تقليل.*الصلاة العادية.*قبل/ })).toBeOnTheScreen()
})

it("shows untested Android diagnostics without claiming device validation", () => {
  const { getByLabelText, getByRole, getByText, queryByText } = render(
    <ThemeProvider>
      <SakinaTamaguiProvider>
        <NavigationContainer>
          <SafeAreaProvider>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Mizan" component={MizanReviewScreen} />
            </Stack.Navigator>
          </SafeAreaProvider>
        </NavigationContainer>
      </SakinaTamaguiProvider>
    </ThemeProvider>,
  )

  fireEvent.press(getByRole("button", { name: "English · LTR" }))
  expect(getByText("Android diagnostics")).toBeOnTheScreen()
  expect(getByLabelText("Detection timing: Untested")).toBeOnTheScreen()
  expect(getByLabelText("End-to-end sound-application timing: Untested")).toBeOnTheScreen()
  expect(getByLabelText("Observed mosque visits: Unavailable")).toBeOnTheScreen()
  expect(getByLabelText("Detected mosque proximity: Unavailable")).toBeOnTheScreen()
  expect(getByLabelText("Battery impact: Untested")).toBeOnTheScreen()
  expect(getByText("Sound mechanism not validated")).toBeOnTheScreen()
  expect(getByText("Example prerequisite: location unavailable")).toBeOnTheScreen()
  expect(getByText("Example prerequisite: mosque data unavailable")).toBeOnTheScreen()
  expect(queryByText(/20\/20|100%|1\.6/)).toBeNull()
})

it("labels every synthetic diagnostic observation and clears only example state", () => {
  const { getByLabelText, getByRole, getByText, queryByText } = render(
    <ThemeProvider>
      <SakinaTamaguiProvider>
        <NavigationContainer>
          <SafeAreaProvider>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Mizan" component={MizanReviewScreen} />
            </Stack.Navigator>
          </SafeAreaProvider>
        </NavigationContainer>
      </SakinaTamaguiProvider>
    </ThemeProvider>,
  )

  fireEvent.press(getByRole("button", { name: "English · LTR" }))
  expect(
    getByRole("button", { name: "Clear diagnostic example", disabled: true }),
  ).toBeOnTheScreen()
  fireEvent.press(getByRole("button", { name: "Show diagnostic example" }))
  expect(getByText("Synthetic observation example · not device validation")).toBeOnTheScreen()
  expect(
    getByLabelText("Detection timing: Example only · detection delay 8 seconds"),
  ).toBeOnTheScreen()
  expect(
    getByLabelText("Observed mosque visits: Example only · observed arrival"),
  ).toBeOnTheScreen()
  expect(
    getByLabelText("Detected mosque proximity: Example only · proximity detected after arrival"),
  ).toBeOnTheScreen()
  expect(getByLabelText("End-to-end sound-application timing: Untested")).toBeOnTheScreen()
  expect(getByLabelText("Battery impact: Untested")).toBeOnTheScreen()
  expect(queryByText(/verified|100%|20\/20|1\.6/i)).toBeNull()
  fireEvent.press(getByRole("button", { name: "Dark" }))
  fireEvent.press(getByRole("button", { name: "العربية · RTL" }))
  expect(getByText("فحوصات أندرويد")).toHaveStyle({
    direction: "rtl",
    writingDirection: "rtl",
    color: "#EDF5F1",
  })
  expect(getByText("مثال ملاحظة مصطنعة · ليس تحققاً على الجهاز")).toBeOnTheScreen()
  fireEvent.press(getByRole("button", { name: "مسح مثال الفحص" }))
  expect(getByLabelText("زمن الكشف: غير مختبر")).toBeOnTheScreen()
  expect(getByLabelText("القرب المكتشف من المسجد: غير متاح")).toBeOnTheScreen()
  expect(queryByText("مثال فقط · تأخر الكشف 8 ثوانٍ")).toBeNull()
})
