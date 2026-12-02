import { Translations } from "./en"
import { sakinaDiagnosticsPreviewTranslations } from "./sakinaDiagnosticsPreview"
import { sakinaStatusPreviewTranslations } from "./sakinaStatusPreview"

const ar: Translations = {
  common: {
    ok: "نعم",
    cancel: "حذف",
    back: "خلف",
  },
  welcomeScreen: {
    postscript:
      "ربما لا يكون هذا هو الشكل الذي يبدو عليه تطبيقك مالم يمنحك المصمم هذه الشاشات وشحنها في هذه الحالة",
    readyForLaunch: "تطبيقك تقريبا جاهز للتشغيل",
    exciting: "اوه هذا مثير",
  },
  errorScreen: {
    title: "هناك خطأ ما",
    friendlySubtitle:
      "هذه هي الشاشة التي سيشاهدها المستخدمون في عملية الانتاج عند حدوث خطأ. سترغب في تخصيص هذه الرسالة ( الموجودة في 'ts.en/i18n/app') وربما التخطيط ايضاً ('app/screens/ErrorScreen'). إذا كنت تريد إزالة هذا بالكامل، تحقق من 'app/app.tsp' من اجل عنصر <ErrorBoundary>.",
    reset: "اعادة تعيين التطبيق",
  },
  emptyStateComponent: {
    generic: {
      heading: "فارغة جداً....حزين",
      content: "لا توجد بيانات حتى الآن. حاول النقر فوق الزر لتحديث التطبيق او اعادة تحميله.",
      button: "لنحاول هذا مرّة أخرى",
    },
  },
  mizanReview: {
    title: "مراجعة ميزان",
    intro: "أمثلة عرض فقط. تغيّر الأزرار هذا المثال، ولا تغيّر إعدادات الجهاز.",
    controls: "المظهر واللغة",
    light: "فاتح",
    dark: "داكن",
    system: "حسب النظام",
    typography: "الخطوط والتدرّج",
    sample: "سكينة ووضوح في كل تفصيل",
    numbers: "أرقام توضيحية",
    time: "وقت توضيحي",
    coordinates: "إحداثيات توضيحية · ليست موقع الجهاز",
    actions: "أزرار توضيحية",
    ready: "المثال جاهز",
    complete: "اكتمل المثال",
    run: "تشغيل المثال",
    reset: "إعادة ضبط المثال",
    unavailable: "مثال غير متاح",
    fonts: "Tajawal · أوزان 400 / 500 / 700",
    arabicRtl: "العربية · RTL",
    englishLtr: "English · LTR",
  },
  sakinaSettingsPreview: {
    title: "الإعدادات والخصوصية",
    intro:
      "إعدادات توضيحية فقط. لا تشغّل الأتمتة أو تصل إلى الموقع أو تغيّر أصوات الجهاز أو تحفظ التفضيلات. لا يوجد إعداد لحساب أو ملف شخصي.",
    automation: "الأتمتة",
    outside: "الإسكات خارج نوافذ الصلاة",
    continuation: "متابعة الإسكات بعد انتهاء نافذة الصلاة",
    boot: "البدء عند تشغيل الجهاز",
    inactive: "غير نشط عند تفعيل الإسكات خارج نوافذ الصلاة. يبقى تفضيلك محفوظًا.",
    next: "يُطبّق في الجلسة التالية",
    immediate: "إيقاف الأتمتة أو اختيار إيقاف ينهي الجلسة الحالية فورًا.",
    duration: "المدة القصوى للجلسة",
    departure: "قد ينهي رصد المغادرة جلسة أقصر.",
    decrease: "تقليل المدة القصوى للجلسة",
    increase: "زيادة المدة القصوى للجلسة",
    minute: "دقيقة",
  },
  sakinaPrayerWindowsPreview: {
    title: "نوافذ تفعيل الصلاة",
    intro:
      "تحدد هذه النوافذ متى يمكن أن تبدأ جلسة في وضع التصفية بنوافذ الصلاة. وهي منفصلة عن المدة القصوى للجلسة.",
    valid: "بيانات الصلاة متاحة · نافذة حالية توضيحية",
    windowTitle: "نافذة الصلاة الحالية التوضيحية",
    prayerName: "العصر",
    prayerTime: "وقت الصلاة المحلي · مثال",
    windowStart: "بداية النافذة",
    windowEnd: "نهاية النافذة",
    unavailable: "بيانات الصلاة غير متاحة",
    unavailableDescription:
      "لا يمكن لوضع التصفية بنوافذ الصلاة بدء جلسة جديدة دون أوقات صلاة محلية صالحة. هذا المثال غير متاح.",
    mode: "وضع التواجد قرب المسجد لا يحتاج إلى بيانات أوقات الصلاة. أما وضع التصفية بنوافذ الصلاة فيحتاج إليها.",
    duration:
      "تحدد نافذة تفعيل الصلاة متى يمكن أن تبدأ الجلسة؛ أما المدة القصوى فتحدد طول الجلسة الواحدة. وقد تنتهي قبل ذلك عند رصد المغادرة.",
    localInputs: "أوقات الصلاة والمنطقة الزمنية المحلية · أمثلة فقط",
    localDhuhr: "الظهر المحلي التوضيحي",
    timezone: "المنطقة الزمنية المحلية التوضيحية",
    noCity: "لا حاجة لاختيار مدينة",
    ordinary: "إزاحات الصلوات العادية",
    friday: "إزاحات الجمعة · مرتبطة بوقت الظهر المحلي",
    fridayRule: "تحل هذه النافذة يوم الجمعة محل نافذة الظهر العادية.",
    before: "قبل",
    after: "بعد",
    minute: "دقيقة",
    applies: "يُطبّق في الجلسة التالية",
    decrease: "تقليل",
    increase: "زيادة",
    offset: "إزاحة",
    ordinaryName: "الصلاة العادية",
    fridayName: "الجمعة",
    step: "خطوات خمس دقائق · من 0 إلى 120 دقيقة",
  },
  sakinaDiagnosticsPreview: sakinaDiagnosticsPreviewTranslations.ar,
  sakinaStatusPreview: sakinaStatusPreviewTranslations.ar,
}

export default ar
