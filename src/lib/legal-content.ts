/**
 * Long-form bilingual page content (About, Privacy, Refunds). Kept out of the UI
 * dictionary because these are documents, not interface strings. `{field}` tokens are
 * filled from BUSINESS config; missing values render as an owner-supplied marker.
 * Policies are drafts written only from what the product actually does — the owner
 * must review them (and have them checked locally) before publication.
 */
export type Bi = { en: string; ar: string };
export type Block = { p: Bi } | { list: Bi[] };
export interface DocSection {
  id: string;
  title: Bi;
  blocks: Block[];
}
export interface LegalDoc {
  title: Bi;
  intro: Bi;
  sections: DocSection[];
}

const p = (en: string, ar: string): Block => ({ p: { en, ar } });
const list = (...items: [string, string][]): Block => ({
  list: items.map(([en, ar]) => ({ en, ar })),
});

export const ABOUT: LegalDoc = {
  title: { en: "About MINIMA", ar: "عن MINIMA" },
  intro: {
    en: "MINIMA is a calm, paper-inspired digital planner made for students. Plan better. Live better.",
    ar: "MINIMA مخطِّط رقمي هادئ مستوحى من الورق، صُمِّم للطلاب. خطِّط أفضل، عِش أفضل.",
  },
  sections: [
    {
      id: "what",
      title: { en: "What we make", ar: "ما نقدّمه" },
      blocks: [
        p(
          "MINIMA brings a student's week, deadlines, notes and habits into one quiet place, in English and Arabic. You can plan on screen and print the same week on A4 paper.",
          "يجمع MINIMA أسبوع الطالب ومواعيده وملاحظاته وعاداته في مكان هادئ واحد، بالعربية والإنجليزية. يمكنك التخطيط على الشاشة وطباعة الأسبوع نفسه على ورق A4.",
        ),
      ],
    },
    {
      id: "products",
      title: { en: "Our products", ar: "منتجاتنا" },
      blocks: [
        list(
          [
            "Starter — the free digital planner with accounts, private cloud saving, core views, tasks, notes, habits, themes, built-in stickers and printing.",
            "Starter — مخطِّط رقمي مجاني يتضمّن الحسابات والحفظ السحابي الخاص والعروض الأساسية والمهام والملاحظات والعادات والألوان والملصقات المدمجة والطباعة.",
          ],
          [
            "MINIMA CLEAR — a concept preview of implemented customisation features. It is not a purchasable subscription.",
            "MINIMA CLEAR — معاينة مفاهيمية لميزات تخصيص مطبّقة، وليست اشتراكًا متاحًا للشراء.",
          ],
          [
            "MINIMA PLUS, PRO and MAX — coming soon. Their feature sets are not available yet.",
            "MINIMA PLUS وPRO وMAX — قريبًا. مجموعات ميزاتها غير متاحة بعد.",
          ],
        ),
        p(
          "All MINIMA products are digital. No physical goods are shipped, and no paid subscriptions are currently available.",
          "جميع منتجات MINIMA رقمية. لا نشحن منتجات مادية، ولا توجد حاليًا اشتراكات مدفوعة متاحة.",
        ),
      ],
    },
    {
      id: "contact",
      title: { en: "Contact", ar: "التواصل" },
      blocks: [
        p(
          "MINIMA is the product name. For questions about the planner or your account, contact {supportEmail} or {supportPhone}. More contact channels are listed on the Contact page.",
          "MINIMA هو اسم المنتج. لأسئلة المخطِّط أو حسابك، تواصل عبر {supportEmail} أو {supportPhone}. تجد قنوات التواصل الأخرى في صفحة «تواصل معنا».",
        ),
      ],
    },
  ],
};

export const PRIVACY: LegalDoc = {
  title: { en: "Privacy Policy", ar: "سياسة الخصوصية" },
  intro: {
    en: "This draft explains what information the current MINIMA site handles and the choices you have. Questions can be sent to {supportEmail}.",
    ar: "توضّح هذه المسودة المعلومات التي يتعامل معها موقع MINIMA الحالي والخيارات المتاحة لك. يمكن إرسال الأسئلة إلى {supportEmail}.",
  },
  sections: [
    {
      id: "account",
      title: { en: "Your account", ar: "حسابك" },
      blocks: [
        p(
          "To create an account we ask for your email address and a password. A display name is optional. Authentication is provided by Lovable Cloud; passwords are handled by that service and are not stored in MINIMA's profile or planner tables.",
          "لإنشاء حساب نطلب بريدك الإلكتروني وكلمة مرور، والاسم المعروض اختياري. توفّر Lovable Cloud نظام المصادقة؛ يتولى ذلك النظام التعامل مع كلمات المرور، ولا تُحفظ كلمات المرور في جدولَي الملف الشخصي أو المخطِّط في MINIMA.",
        ),
        p(
          "We use your email to sign you in, confirm your address, reset your password and answer support requests.",
          "نستخدم بريدك لتسجيل الدخول وتأكيد العنوان وإعادة تعيين كلمة المرور والرد على طلبات الدعم.",
        ),
      ],
    },
    {
      id: "planner",
      title: { en: "Your planner content", ar: "محتوى مخطِّطك" },
      blocks: [
        p(
          "Schedules, tasks, notes, habits, theme choices and sticker-board layout are saved privately to your account. Authenticated database policies restrict reads and writes to the owner of each row.",
          "تُحفظ الجداول والمهام والملاحظات والعادات واختيارات الألوان وترتيب الملصقات بشكل خاص في حسابك. تقتصر سياسات قاعدة البيانات للمستخدمين المسجّلين على قراءة الصفوف التي يملكها كل مستخدم وتعديلها.",
        ),
        p(
          "Custom sticker images you choose are represented by temporary browser object URLs. They remain in the current tab only, are excluded from saved planner data and disappear on refresh.",
          "تُعرض صور الملصقات الخاصة التي تختارها عبر روابط مؤقتة في المتصفح. تبقى في علامة التبويب الحالية فقط، ولا تُضمَّن في بيانات المخطِّط المحفوظة، وتختفي عند التحديث.",
        ),
      ],
    },
    {
      id: "device",
      title: { en: "What is stored on your device", ar: "ما يُحفظ على جهازك" },
      blocks: [
        list(
          ["Your language choice (English or Arabic).", "اختيارك للغة (العربية أو الإنجليزية)."],
          ["Your sign-in session, so you stay signed in.", "جلسة تسجيل الدخول، لتبقى مسجّلًا."],
          [
            "A pre-account browser planner, if one exists, may be imported once when your account has no cloud planner. The browser copy is left unchanged as a backup.",
            "إذا وُجد مخطِّط سابق في المتصفح قبل إنشاء الحساب، فقد يُستورد مرة واحدة عندما لا يحتوي حسابك على مخطِّط سحابي. تبقى نسخة المتصفح دون تغيير كنسخة احتياطية.",
          ],
        ),
        p(
          "Loading and cloud-saving the current planner require a connection. If a save fails, the app marks the changes as not saved and offers a retry; it does not claim they reached your account.",
          "يتطلّب تحميل المخطِّط الحالي وحفظه سحابيًا اتصالًا بالإنترنت. إذا تعذّر الحفظ، يوضّح التطبيق أن التغييرات لم تُحفظ ويتيح إعادة المحاولة، ولا يدّعي وصولها إلى حسابك.",
        ),
        p("We do not use advertising cookies.", "لا نستخدم ملفات تعريف ارتباط إعلانية."),
      ],
    },
    {
      id: "analytics",
      title: { en: "Visitor analytics", ar: "إحصاءات الزوار" },
      blocks: [
        p(
          "Visitor analytics and click tracking are enabled for this Lovable project. Lovable may process page visits, clicks and technical usage or diagnostic information for us.",
          "إحصاءات الزوار وتتبّع النقرات مفعّلان لهذا المشروع على Lovable. قد تعالج Lovable زيارات الصفحات والنقرات والمعلومات التقنية عن الاستخدام والتشخيص نيابةً عنا.",
        ),
        p(
          "Provider-side collection, storage and retention are controlled by Lovable's current terms and privacy policy (lovable.dev/privacy). The owner must verify those terms and any required notices before finalising this draft.",
          "تخضع عمليات الجمع والتخزين والاحتفاظ لدى المزوّد لشروط Lovable الحالية وسياسة خصوصيتها ‏(lovable.dev/privacy). يجب على المالك التحقق من تلك الشروط وأي إشعارات مطلوبة قبل اعتماد هذه المسودة.",
        ),
      ],
    },
    {
      id: "third",
      title: { en: "Service providers", ar: "مزوّدو الخدمات" },
      blocks: [
        list(
          [
            "Lovable Cloud — hosts the site, the sign-in system and saved planner data.",
            "Lovable Cloud — يستضيف الموقع ونظام تسجيل الدخول وبيانات المخطِّط المحفوظة.",
          ],
          [
            "Google Fonts — delivers the site's typefaces; your browser requests them from Google, which receives the network information needed to answer that request.",
            "Google Fonts — يقدّم خطوط الموقع؛ يطلبها متصفحك من Google التي تتلقّى معلومات الشبكة اللازمة للرد على الطلب.",
          ],
        ),
        p(
          "Paymob is not enabled. The site collects no payment details and sends no payment information to Paymob.",
          "Paymob غير مفعّل. لا يجمع الموقع بيانات دفع ولا يرسل أي معلومات دفع إلى Paymob.",
        ),
        p("We do not sell your personal information.", "لا نبيع معلوماتك الشخصية."),
      ],
    },
    {
      id: "rights",
      title: { en: "Your choices and rights", ar: "خياراتك وحقوقك" },
      blocks: [
        p(
          "You can view and edit your planner while signed in. To request access, correction or deletion of your account and data, email {supportEmail}.",
          "يمكنك عرض مخطِّطك وتعديله أثناء تسجيل الدخول. لطلب الاطلاع على حسابك وبياناتك أو تصحيحها أو حذفها، راسلنا على {supportEmail}.",
        ),
        p(
          "Privacy rules differ by country. This draft must be reviewed by the owner and a local legal adviser against the laws that apply to MINIMA.",
          "تختلف قواعد الخصوصية من بلد لآخر. يجب أن يراجع المالك ومستشار قانوني محلي هذه المسودة وفق القوانين المطبَّقة على MINIMA.",
        ),
      ],
    },
  ],
};

export const REFUNDS: LegalDoc = {
  title: { en: "Refund & Cancellation Policy", ar: "سياسة الاسترداد والإلغاء" },
  intro: {
    en: "Paid MINIMA subscriptions are not currently available. The free Starter plan involves no payment.",
    ar: "اشتراكات MINIMA المدفوعة غير متاحة حاليًا. باقة Starter المجانية لا تتضمّن أي دفع.",
  },
  sections: [
    {
      id: "current",
      title: { en: "Current availability", ar: "التوافر الحالي" },
      blocks: [
        p(
          "No subscription payments, orders or renewals can be made through this site. Checkout is an informational plan preview only and collects no personal or payment details.",
          "لا يمكن إجراء مدفوعات اشتراك أو طلبات أو تجديدات عبر هذا الموقع. صفحة الدفع معاينة معلوماتية للباقات فقط ولا تجمع بيانات شخصية أو بيانات دفع.",
        ),
        p(
          "CLEAR is a non-purchasable concept preview. PLUS, PRO and MAX are coming soon. Displayed prices are informational and are not an offer to subscribe.",
          "CLEAR معاينة مفاهيمية غير متاحة للشراء، وPLUS وPRO وMAX قريبًا. الأسعار المعروضة للمعلومات وليست عرضًا للاشتراك.",
        ),
      ],
    },
    {
      id: "future",
      title: { en: "Future paid plans", ar: "الباقات المدفوعة مستقبلًا" },
      blocks: [
        p(
          "Because paid subscriptions have not launched, there are no paid-subscription cancellations or refunds to process. Final cancellation, renewal and refund terms will be published before paid plans become available.",
          "لأن الاشتراكات المدفوعة لم تُطلق، لا توجد عمليات إلغاء أو استرداد لاشتراكات مدفوعة. ستُنشر شروط الإلغاء والتجديد والاسترداد النهائية قبل إتاحة الباقات المدفوعة.",
        ),
        p(
          "Those future terms require owner approval and local legal review. No refund window, retention period or payment-processor commitment is made in this draft.",
          "تتطلّب تلك الشروط المستقبلية موافقة المالك ومراجعة قانونية محلية. لا تتضمّن هذه المسودة التزامًا بمدة استرداد أو احتفاظ بالمزايا أو معالجة عبر مزوّد دفع.",
        ),
      ],
    },
    {
      id: "contact",
      title: { en: "Questions", ar: "استفسارات" },
      blocks: [
        p(
          "Questions about this draft can be sent to {supportEmail} or {supportPhone}.",
          "يمكن إرسال الأسئلة عن هذه المسودة إلى {supportEmail} أو {supportPhone}.",
        ),
      ],
    },
  ],
};
