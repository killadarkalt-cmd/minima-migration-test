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
          "MINIMA brings a student's week, deadlines, notes and habits into one quiet place, in English and Arabic. You can plan on screen and print the very same week on A4 paper.",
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
            "Starter — a free digital planner with the core views, tasks, notes, habits and a basic printable.",
            "Starter — مخطِّط رقمي مجاني بالعروض الأساسية والمهام والملاحظات والعادات ونسخة مطبوعة أساسية.",
          ],
          [
            "MINIMA CLEAR — a paid subscription tier for advanced personalisation (pricing to be announced).",
            "MINIMA CLEAR — باقة اشتراك مدفوعة للتخصيص المتقدّم (يُعلَن السعر لاحقًا).",
          ],
        ),
        p(
          "All MINIMA products are digital and delivered online. We do not ship physical goods.",
          "جميع منتجات MINIMA رقمية وتُقدَّم عبر الإنترنت، ولا نشحن أي منتجات مادية.",
        ),
      ],
    },
    {
      id: "company",
      title: { en: "The business behind MINIMA", ar: "النشاط التجاري وراء MINIMA" },
      blocks: [
        p(
          "MINIMA is operated by {legalName}, registered in {country}. Commercial registration: {registrationNumber}.",
          "يدير MINIMA {legalName}، المسجَّل في {country}. رقم السجل التجاري: {registrationNumber}.",
        ),
        p(
          "Reach us at {supportEmail} or {supportPhone}.",
          "تواصل معنا عبر {supportEmail} أو {supportPhone}.",
        ),
      ],
    },
  ],
};

export const PRIVACY: LegalDoc = {
  title: { en: "Privacy Policy", ar: "سياسة الخصوصية" },
  intro: {
    en: "This policy explains what information MINIMA handles, why, and the choices you have. It is operated by {legalName} ({supportEmail}).",
    ar: "توضّح هذه السياسة المعلومات التي يتعامل معها MINIMA وسبب ذلك والخيارات المتاحة لك. يُدار الموقع من قِبل {legalName} ({supportEmail}).",
  },
  sections: [
    {
      id: "account",
      title: { en: "Your account", ar: "حسابك" },
      blocks: [
        p(
          "To create an account we ask for your email address and a password. A display name is optional. Your password is stored by our sign-in provider in hashed form; we never see it.",
          "لإنشاء حساب نطلب بريدك الإلكتروني وكلمة مرور، والاسم المعروض اختياري. يحفظ مزوّد تسجيل الدخول كلمة المرور بصيغة مشفّرة ولا نطّلع عليها.",
        ),
        p(
          "We use your email only to sign you in, confirm your address, reset your password and answer support requests.",
          "نستخدم بريدك فقط لتسجيل الدخول وتأكيد العنوان وإعادة تعيين كلمة المرور والرد على طلبات الدعم.",
        ),
      ],
    },
    {
      id: "planner",
      title: { en: "Your planner content", ar: "محتوى مخطِّطك" },
      blocks: [
        p(
          "Schedules, tasks, notes, habits, theme choices and sticker-board layout are saved privately to your account so you can use them on your devices. Database rules ensure only you can read or change them.",
          "تُحفظ الجداول والمهام والملاحظات والعادات واختيارات الألوان وترتيب الملصقات بشكل خاص في حسابك لتستخدمها على أجهزتك، وتضمن قواعد قاعدة البيانات أن تكون أنت وحدك من يقرأها أو يعدّلها.",
        ),
        p(
          "Custom sticker images you upload are kept in your browser for the current session only and are not sent to our servers.",
          "صور الملصقات التي ترفعها تبقى في متصفحك خلال الجلسة الحالية فقط ولا تُرسل إلى خوادمنا.",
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
            "A local copy of planner data, used as a backup and for offline demo mode.",
            "نسخة محلية من بيانات المخطِّط، تُستخدم كنسخة احتياطية ولوضع العرض دون اتصال.",
          ],
        ),
        p(
          "These are stored in your browser's local storage and are needed for the site to work. We do not use advertising cookies.",
          "تُحفظ هذه البيانات في التخزين المحلي لمتصفحك وهي ضرورية لعمل الموقع، ولا نستخدم ملفات تعريف ارتباط إعلانية.",
        ),
      ],
    },
    {
      id: "analytics",
      title: { en: "Visitor analytics", ar: "إحصاءات الزوار" },
      blocks: [
        p(
          "We use Lovable's visitor analytics to understand how the site is used. It uses no cookies, stores nothing on your device, doesn't keep IP addresses and doesn't identify visitors. Lovable collects this data for us. Lovable's privacy policy (lovable.dev/privacy) explains how it handles it.",
          "نستخدم إحصاءات الزوار من Lovable لفهم طريقة استخدام الموقع. لا تستخدم ملفات تعريف الارتباط، ولا تحفظ شيئًا على جهازك، ولا تحتفظ بعناوين IP، ولا تحدّد هوية الزوار. تجمع Lovable هذه البيانات نيابةً عنا، وتوضّح سياسة خصوصية Lovable ‏(lovable.dev/privacy) طريقة تعاملها معها.",
        ),
        p(
          "It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and which buttons and links are clicked. This is recorded for every visitor. Detailed data is kept for 90 days and daily summaries for a year.",
          "تسجّل الصفحات التي تمّت زيارتها، ومصدر الزيارة، والدولة، والمتصفح، ونظام التشغيل، ونوع الجهاز، ومدة البقاء، وسرعة تحميل الصفحات، والأخطاء، والأزرار والروابط التي يُنقر عليها. يُسجَّل ذلك لكل زائر، وتُحفظ البيانات التفصيلية 90 يومًا والملخصات اليومية لمدة عام.",
        ),
      ],
    },
    {
      id: "third",
      title: { en: "Service providers", ar: "مزوّدو الخدمات" },
      blocks: [
        list(
          [
            "Lovable Cloud — hosts the site, the sign-in system and your saved planner data.",
            "Lovable Cloud — يستضيف الموقع ونظام تسجيل الدخول وبيانات مخطِّطك المحفوظة.",
          ],
          [
            "Google Fonts — delivers the site's typefaces; your browser requests them from Google, which receives your IP address.",
            "Google Fonts — يقدّم خطوط الموقع؛ يطلبها متصفحك من Google التي تتلقّى عنوان IP الخاص بك.",
          ],
          [
            "Paymob (planned) — once enabled, card payments will be processed on Paymob's secure page. MINIMA will not see or store card numbers.",
            "Paymob (مخطَّط له) — بعد التفعيل، ستُعالَج مدفوعات البطاقات في صفحة Paymob الآمنة، ولن تطّلع MINIMA على أرقام البطاقات أو تخزّنها.",
          ],
        ),
        p("We do not sell your personal information.", "لا نبيع معلوماتك الشخصية."),
      ],
    },
    {
      id: "rights",
      title: { en: "Your choices and rights", ar: "خياراتك وحقوقك" },
      blocks: [
        p(
          "You can view and edit your planner at any time. To access, correct or delete your account and data, email {supportEmail}. We'll respond within a reasonable time.",
          "يمكنك عرض مخطِّطك وتعديله في أي وقت. لطلب الاطلاع على حسابك وبياناتك أو تصحيحها أو حذفها، راسلنا على {supportEmail} وسنردّ خلال مدة معقولة.",
        ),
        p(
          "Privacy rules differ by country; this draft must be reviewed against the laws that apply where MINIMA operates.",
          "تختلف قواعد الخصوصية من بلد لآخر، ويجب مراجعة هذه المسودة وفق القوانين المطبَّقة حيث يعمل MINIMA.",
        ),
      ],
    },
  ],
};

export const REFUNDS: LegalDoc = {
  title: { en: "Refund & Cancellation Policy", ar: "سياسة الاسترداد والإلغاء" },
  intro: {
    en: "This policy covers paid MINIMA subscriptions. The free Starter plan involves no payment.",
    ar: "تنطبق هذه السياسة على اشتراكات MINIMA المدفوعة، أما باقة Starter المجانية فلا تتضمّن أي دفع.",
  },
  sections: [
    {
      id: "product",
      title: { en: "What you buy", ar: "ما تشتريه" },
      blocks: [
        p(
          "MINIMA CLEAR is a digital subscription that unlocks extra personalisation in your online account. Nothing physical is shipped, so there are no delivery or return-shipping costs.",
          "MINIMA CLEAR اشتراك رقمي يفتح ميزات تخصيص إضافية في حسابك على الإنترنت. لا يُشحن أي منتج مادي، فلا توجد تكاليف توصيل أو إرجاع.",
        ),
      ],
    },
    {
      id: "cancel",
      title: { en: "Cancelling", ar: "الإلغاء" },
      blocks: [
        p(
          "You can cancel a subscription at any time by contacting {supportEmail}. Cancellation stops future renewals; you keep CLEAR features until the end of the period already paid for. Your planner content is never deleted when you cancel — your account returns to Starter.",
          "يمكنك إلغاء الاشتراك في أي وقت بالتواصل عبر {supportEmail}. يوقف الإلغاء التجديدات القادمة، وتحتفظ بميزات CLEAR حتى نهاية الفترة المدفوعة. لا يُحذف محتوى مخطِّطك عند الإلغاء، بل يعود حسابك إلى باقة Starter.",
        ),
      ],
    },
    {
      id: "refunds",
      title: { en: "Refunds", ar: "الاسترداد" },
      blocks: [
        p(
          "You may request a refund within {refundWindowDays} days of a payment by emailing {supportEmail} with the email on your account and the payment date.",
          "يمكنك طلب استرداد خلال {refundWindowDays} يومًا من تاريخ الدفع بمراسلة {supportEmail} مع ذكر بريد حسابك وتاريخ الدفع.",
        ),
        p(
          "Approved refunds are returned to the original payment method through Paymob. The time for the money to appear depends on your bank.",
          "تُعاد المبالغ المستردّة المعتمدة إلى وسيلة الدفع الأصلية عبر Paymob، وتعتمد مدة ظهورها على مصرفك.",
        ),
        p(
          "Duplicate charges or charges made in error are always refunded in full.",
          "تُستردّ دائمًا بالكامل المبالغ المخصومة مرتين أو عن طريق الخطأ.",
        ),
      ],
    },
    {
      id: "contact",
      title: { en: "Questions", ar: "استفسارات" },
      blocks: [
        p(
          "Contact {legalName} at {supportEmail} or {supportPhone}.",
          "تواصل مع {legalName} عبر {supportEmail} أو {supportPhone}.",
        ),
      ],
    },
  ],
};
