export const sakinaDiagnosticsPreviewTranslations = {
  en: {
    title: "Android diagnostics",
    intro:
      "Presentation only. No diagnostics run, permissions requested, location accessed, or device sounds changed.",
    device: "Intended test device · compatibility untested",
    deviceNote:
      "Reference test configuration: Android 14 · One UI 6.1. Installed versions have not been checked by this preview.",
    detection: "Gate 2 · Detection feasibility",
    targets:
      "Experimental targets: detection response within 5 seconds, departure release within 30 seconds, and zero unintended activations. These are benchmarks, not guaranteed capabilities.",
    detectionTiming: "Detection timing",
    soundTiming: "End-to-end sound-application timing",
    timingNote:
      "Detection timing measures proximity to the would-trigger event. Sound-application timing also includes applying the sound restriction; detection alone cannot validate it.",
    visits: "Observed mosque visits",
    proximity: "Detected mosque proximity",
    visitsNote:
      "Observed attendance and detected proximity are separate observations. Proximity does not prove physical entry.",
    locked: "Locked-screen detection",
    unlocked: "Unlocked-screen detection",
    battery: "Battery impact",
    untested: "Untested",
    unavailable: "Unavailable",
    sound: "Gate 3 · Prerequisites and sound comparison",
    mechanism: "Sound mechanism not validated",
    mechanismNote:
      "Silent/Mute and DND remain candidates for controlled testing. DND access is conditional on the mechanism selected after validation; it is not a universal prerequisite. No access is requested here.",
    location: "Example prerequisite: location unavailable",
    locationNote:
      "Without required location access, proximity monitoring cannot operate. This is an example limitation, not a reading of device permissions.",
    data: "Example prerequisite: mosque data unavailable",
    dataNote:
      "Missing or unusable mapped mosque data prevents proximity evaluation. Prayer data is additionally required only in prayer-window-filtered mode.",
    calls: "Incoming cellular and VoIP ringing",
    notifications: "SMS and app notification sounds",
    media: "Playing and newly started media",
    alarms: "Alarms and timers · Samsung Clock settings",
    system: "System sounds and vibration",
    restoration: "Manual precedence and sound restoration",
    soundNote:
      "All sound results remain untested for both candidates. Calls and messages still arrive; suppression concerns sound. Existing restrictions and manual changes require device testing.",
    field: "Field observations",
    fieldNote:
      "No mosque, map boundary, detection radius, or data coverage has been validated here. Battery impact needs a comparison with similar use without monitoring.",
    logs: "Diagnostic logs are intended to stay local and are not automatically transmitted. This preview does not collect, store, delete, export, or execute diagnostics.",
    show: "Show diagnostic example",
    reset: "Clear diagnostic example",
    exampleState: "Synthetic observation example · not device validation",
    exampleTiming: "Example only · detection delay 8 seconds",
    exampleVisit: "Example only · observed arrival",
    exampleProximity: "Example only · proximity detected after arrival",
  },
  ar: {
    title: "فحوصات أندرويد",
    intro:
      "عرض توضيحي فقط. لا تُنفّذ فحوصات ولا تُطلب صلاحيات ولا يُستخدم الموقع ولا تُغيّر أصوات الجهاز.",
    device: "جهاز الفحص المقصود · التوافق غير مختبر",
    deviceNote:
      "إعداد الفحص المرجعي: أندرويد 14 · One UI 6.1. لم يتحقق هذا العرض من الإصدارات المثبتة.",
    detection: "بوابة الفحص 2 · جدوى الكشف",
    targets:
      "أهداف تجريبية: استجابة الكشف خلال 5 ثوانٍ، وإنهاء الإسكات بعد المغادرة خلال 30 ثانية، وصفر تفعيل غير مقصود. هذه معايير للتجربة وليست قدرات مضمونة.",
    detectionTiming: "زمن الكشف",
    soundTiming: "الزمن الكلي حتى تطبيق الإسكات",
    timingNote:
      "يقيس زمن الكشف المدة حتى حدث التفعيل المفترض للقرب. ويشمل الزمن الكلي تطبيق قيد الصوت أيضاً؛ لا يكفي الكشف وحده للتحقق منه.",
    visits: "زيارات المسجد المرصودة",
    proximity: "القرب المكتشف من المسجد",
    visitsNote: "الحضور المرصود والقرب المكتشف ملاحظتان منفصلتان. القرب لا يثبت الدخول الفعلي.",
    locked: "الكشف مع قفل الشاشة",
    unlocked: "الكشف مع فتح الشاشة",
    battery: "أثر البطارية",
    untested: "غير مختبر",
    unavailable: "غير متاح",
    sound: "بوابة الفحص 3 · المتطلبات ومقارنة الصوت",
    mechanism: "آلية الإسكات غير متحقق منها",
    mechanismNote:
      "الوضع الصامت وعدم الإزعاج مرشحان لفحص مضبوط. تعتمد الحاجة إلى صلاحية عدم الإزعاج على الآلية المختارة بعد التحقق؛ وليست متطلباً عاماً. لا تُطلب أي صلاحية هنا.",
    location: "متطلب توضيحي: الموقع غير متاح",
    locationNote:
      "لا تعمل مراقبة القرب دون الوصول المطلوب إلى الموقع. هذا قيد توضيحي وليس قراءة لصلاحيات الجهاز.",
    data: "متطلب توضيحي: بيانات المسجد غير متاحة",
    dataNote:
      "تمنع بيانات المسجد المفقودة أو غير الصالحة تقييم القرب. تُطلب بيانات الصلاة أيضاً في وضع التصفية بنافذة الصلاة فقط.",
    calls: "رنين المكالمات الخلوية وعبر الإنترنت",
    notifications: "أصوات الرسائل وإشعارات التطبيقات",
    media: "الوسائط الجارية والمبدوءة حديثاً",
    alarms: "المنبهات والمؤقتات · إعدادات ساعة سامسونج",
    system: "أصوات النظام والاهتزاز",
    restoration: "أولوية التغيير اليدوي واستعادة الصوت",
    soundNote:
      "تبقى نتائج الصوت غير مختبرة لكلا المرشحين. تستمر المكالمات والرسائل في الوصول؛ الإسكات يتعلق بالصوت. تتطلب القيود السابقة والتغييرات اليدوية فحصاً على الجهاز.",
    field: "ملاحظات الفحص الميداني",
    fieldNote:
      "لم يُتحقق هنا من مسجد أو حدود خريطة أو نطاق كشف أو تغطية بيانات. يحتاج أثر البطارية إلى مقارنة مع استخدام مماثل دون مراقبة.",
    logs: "سجلات الفحص مخصصة للبقاء محلياً ولا تُرسل تلقائياً. لا يجمع هذا العرض سجلات ولا يخزنها أو يحذفها أو يصدرها أو ينفذ فحوصات.",
    show: "عرض مثال للفحص",
    reset: "مسح مثال الفحص",
    exampleState: "مثال ملاحظة مصطنعة · ليس تحققاً على الجهاز",
    exampleTiming: "مثال فقط · تأخر الكشف 8 ثوانٍ",
    exampleVisit: "مثال فقط · وصول مرصود",
    exampleProximity: "مثال فقط · قرب مكتشف بعد الوصول",
  },
}
