import { sakinaDiagnosticsPreviewTranslations } from "./sakinaDiagnosticsPreview"
import { sakinaStatusPreviewTranslations } from "./sakinaStatusPreview"

const en = {
  common: {
    ok: "OK!",
    cancel: "Cancel",
    back: "Back",
  },
  welcomeScreen: {
    postscript:
      "psst  — This probably isn't what your app looks like. (Unless your designer handed you these screens, and in that case, ship it!)",
    readyForLaunch: "Your app, almost ready for launch!",
    exciting: "(ohh, this is exciting!)",
  },
  errorScreen: {
    title: "Something went wrong!",
    friendlySubtitle:
      "This is the screen that your users will see in production when an error is thrown. You'll want to customize this message (located in `app/i18n/en.ts`) and probably the layout as well (`app/screens/ErrorScreen`). If you want to remove this entirely, check `app/app.tsx` for the <ErrorBoundary> component.",
    reset: "RESET APP",
  },
  emptyStateComponent: {
    generic: {
      heading: "So empty... so sad",
      content: "No data found yet. Try clicking the button to refresh or reload the app.",
      button: "Let's try this again",
    },
  },
  mizanReview: {
    title: "Mizan review",
    intro: "Presentation examples only. Actions change this example, not device settings.",
    controls: "Appearance and language",
    light: "Light",
    dark: "Dark",
    system: "System theme",
    typography: "Typography hierarchy",
    sample: "Calm and clarity in every detail",
    numbers: "Example numerals",
    time: "Example time",
    coordinates: "Example coordinates · not device location",
    actions: "Example actions",
    ready: "Example ready",
    complete: "Example complete",
    run: "Run example",
    reset: "Reset example",
    unavailable: "Unavailable example",
    fonts: "Inter · weights 400 / 500 / 600 / 700",
    arabicRtl: "العربية · RTL",
    englishLtr: "English · LTR",
  },
  sakinaSettingsPreview: {
    title: "Settings and privacy",
    intro:
      "Example settings only. The controls do not start automation, access location, change device sounds, or save preferences. No account or profile setup is shown.",
    automation: "Automation",
    outside: "Silence outside prayer windows",
    continuation: "Continue silencing after the prayer window closes",
    boot: "Start on Device Boot",
    inactive: "Inactive while Silence outside prayer windows is on. Your preference is retained.",
    next: "Applies next session",
    immediate: "Turning automation off or selecting Stop ends the current session immediately.",
    duration: "Maximum session duration",
    departure: "Detected departure can end a shorter session.",
    decrease: "Decrease maximum session duration",
    increase: "Increase maximum session duration",
    minute: "min",
  },
  sakinaPrayerWindowsPreview: {
    title: "Prayer activation windows",
    intro:
      "These windows filter when prayer-window-filtered mode may begin a session. They are separate from maximum session duration.",
    valid: "Valid prayer data · example current window",
    windowTitle: "Example current prayer window",
    prayerName: "Asr",
    prayerTime: "Local prayer time · example",
    windowStart: "Window start",
    windowEnd: "Window end",
    unavailable: "Unavailable prayer data",
    unavailableDescription:
      "Prayer-window-filtered mode cannot start a new session without valid local prayer times. This example is unavailable.",
    mode: "Mosque-presence mode does not require prayer-time data. Prayer-window-filtered mode does.",
    duration:
      "A prayer activation window filters when a session may begin; maximum session duration limits how long one session may last. Departure can end it sooner.",
    localInputs: "Local prayer times and timezone · examples only",
    localDhuhr: "Example local Dhuhr",
    timezone: "Example local timezone",
    noCity: "No city selection required",
    ordinary: "Ordinary prayer offsets",
    friday: "Friday offsets · anchored to local Dhuhr",
    fridayRule: "On Friday, this window replaces the ordinary Dhuhr window.",
    before: "before",
    after: "after",
    minute: "min",
    applies: "Applies next session",
    decrease: "Decrease",
    increase: "Increase",
    offset: "offset",
    ordinaryName: "ordinary prayer",
    fridayName: "Friday",
    step: "Five-minute steps · 0–120 minutes",
  },
  sakinaDiagnosticsPreview: sakinaDiagnosticsPreviewTranslations.en,
  sakinaStatusPreview: sakinaStatusPreviewTranslations.en,
}

export default en
export type Translations = typeof en
