// =============================================================================
//  THE PLAN CATALOGUE — the one copy.
//
//  Three products, their names and taglines in four languages, their feature
//  lists, and the durations each one is sold in with its price.
//
//  WHY IT LEFT /buy/index.html. The app at kaskalba.com/app/ now shows the
//  same plans on its own "الباقات" screen, and the owner asked for the prices
//  to be on it (2026-11-30). Two hand-kept copies of a price table is how a
//  learner comes to see €14.99 on one page and €13.99 on the other, and
//  neither of us would notice until they did.
//
//  It is a SCRIPT and not a JSON file on purpose: the reasoning below is as
//  much of the catalogue as the numbers are, and JSON cannot carry a comment.
//  Both readers are web pages on this origin, and both simply load it.
//
//  WHAT IT IS NOT. It is not where the price is decided. The amount actually
//  charged is set server-side by the stripe-checkout function from the plan
//  id alone; these numbers are what the reader is SHOWN, and they must match
//  the server. Change one, change the other.
// =============================================================================
(function (root) {
  var F_LEARN = {
    ar: ['٢٠ مستوىً من A1 إلى B2', '١٤٢ درساً منظّماً', '٦٠ سيناريو محادثة مع تدريب النطق', 'بنوك الكلمات بالصوت', 'تتبّع التقدّم والسلسلة اليوميّة'],
    en: ['20 levels from A1 to B2', '142 structured lessons', '60 conversation scenarios with speaking practice', 'Vocabulary banks with audio', 'Progress and daily streak'],
    ru: ['20 уровней от A1 до B2', '142 структурированных урока', '60 разговорных сценариев с отработкой произношения', 'Словари с озвучкой', 'Прогресс и ежедневная серия'],
    tr: ['A1’den B2’ye 20 seviye', '142 yapılandırılmış ders', 'Konuşma alıştırmalı 60 senaryo', 'Sesli kelime bankaları', 'İlerleme ve günlük seri'],
  };
  var F_EXAM = {
    ar: ['كلّ نماذج A1/A2 وB1', 'تصحيحٌ فوريّ مع شرح', 'محاكاةٌ بتوقيت الامتحان', 'تتبّع نتائجك'],
    en: ['All A1/A2 and B1 models', 'Instant marking with explanations', 'Timed like the real exam', 'Your results tracked'],
    ru: ['Все модели A1/A2 и B1', 'Мгновенная проверка с разбором', 'Хронометраж как на экзамене', 'Отслеживание результатов'],
    tr: ['Bütün A1/A2 ve B1 modelleri', 'Açıklamalı anında değerlendirme', 'Gerçek sınav süresiyle', 'Sonuçlarınız kaydedilir'],
  };
  var F_CON = {
    ar: ['كلّ نماذج امتحان الدستور', 'شرح الإجابات', 'تتبّع نتائجك'],
    en: ['All constitution exam models', 'Explained answers', 'Your results tracked'],
    ru: ['Все модели экзамена по Конституции', 'Разбор ответов', 'Отслеживание результатов'],
    tr: ['Bütün anayasa sınavı modelleri', 'Açıklamalı cevaplar', 'Sonuçlarınız kaydedilir'],
  };

  var PRODUCTS = [
    {
      id: 'premium',
      icon: '📚',
      // Both options are recurring Stripe prices, so there is a renewal to
      // cancel and a plan to switch. The exams are fixed periods that end
      // on their own. It decides only which sentence the locked card shows.
      renews: true,
      name: { ar: 'التعلّم والسيناريوهات',
              en: 'Learning & scenarios',
              ru: 'Обучение и сценарии',
              tr: 'Öğrenme ve senaryolar' },
      tagline: { ar: 'المنهج كاملاً من A1 إلى B2، ومعه ستّون سيناريو محادثة تتكلّمها بصوتك.',
                 en: 'The whole curriculum from A1 to B2, with sixty conversation scenarios you speak out loud.',
                 ru: 'Вся программа от A1 до B2 и шестьдесят разговорных сценариев вслух.',
                 tr: 'A1’den B2’ye bütün program ve sesli konuştuğunuz altmış senaryo.' },
      features: F_LEARN,
      options: [
        {
          id: 'premium_monthly',
          amount: 14.99,   // the store price, deliberately identical
          days: 30,
          label: { ar: 'شهريّ', en: 'Monthly', ru: 'Месяц', tr: 'Aylık' },
          per: { ar: 'شهريّاً', en: 'per month', ru: 'в месяц', tr: 'aylık' },
          note: { ar: 'يتجدّد شهريّاً، ويُلغى في أيّ وقت',
                  en: 'Renews monthly, cancel anytime',
                  ru: 'Продлевается ежемесячно, отмена в любой момент',
                  tr: 'Aylık yenilenir, istediğiniz zaman iptal' },
        },
        {
          id: 'premium_annual',
          amount: 99.99,
          days: 365,
          label: { ar: 'سنويّ', en: 'Annual', ru: 'Год', tr: 'Yıllık' },
          per: { ar: 'سنويّاً', en: 'per year', ru: 'в год', tr: 'yıllık' },
          note: { ar: 'سنةٌ كاملة بدفعةٍ واحدة',
                  en: 'A full year, paid once',
                  ru: 'Целый год одним платежом',
                  tr: 'Tam bir yıl, tek ödeme' },
          // Measured against OUR OWN monthly plan, which is on the same card
          // and which the reader can therefore check. That is a comparison,
          // not a price-reduction announcement — and it is why nothing on
          // this page is struck through. Article 6a of Directive 98/6/EC
          // allows a "was" price only if it was charged for 30 days.
          compareWith: 'premium_monthly',
          compareLabel: { ar: 'مقارنةً باثني عشر شهراً', en: 'versus twelve months',
                          ru: 'по сравнению с 12 месяцами', tr: 'on iki aya kıyasla' },
          badge: { ar: 'أفضل قيمة', en: 'Best value', ru: 'Выгоднее всего', tr: 'En avantajlı' },
        },
      ],
    },
    {
      id: 'examsim',
      icon: '🏛️',
      renews: false,
      name: { ar: 'محاكاة امتحان الدولة',
              en: 'State exam simulation',
              ru: 'Симуляция госэкзамена',
              tr: 'Devlet sınavı simülasyonu' },
      tagline: { ar: 'نماذج A1/A2 وB1 كاملة، بتوقيت الامتحان نفسه.',
                 en: 'The full A1/A2 and B1 models, timed like the exam itself.',
                 ru: 'Полные модели A1/A2 и B1 с экзаменационным хронометражем.',
                 tr: 'Sınavın kendi süresiyle, eksiksiz A1/A2 ve B1 modelleri.' },
      features: F_EXAM,
      options: [
        {
          // WEB ONLY. apple.ts records that a two-week prepaid was skipped
          // because "Play offers no 2-week prepaid, so iOS matches" — a store
          // limitation, not a product decision. Stripe has no such limit, so
          // the web offers the length the stores could not. The app honours
          // it without knowing it exists: the entitlement is examsim until a
          // date, and the date comes from kk_days.
          //
          // The stores' seven-day pass is deliberately NOT carried here;
          // three lengths of one package is a decision too many on a page
          // whose job is to be decided quickly.
          id: 'examsim_biweekly',
          // 14.99 since 2026-12-01: the owner created the live-mode prices
          // and approved them, and this line was read off his own screenshot
          // of the Stripe price page, not off a number said in conversation.
          // It was 13.99 in test mode.
          amount: 14.99,
          days: 14,
          label: { ar: 'أسبوعان', en: 'Two weeks', ru: 'Две недели', tr: 'İki hafta' },
          per: { ar: 'لأسبوعين', en: 'for two weeks', ru: 'на две недели', tr: 'iki hafta için' },
          note: { ar: 'للامتحان القريب، بلا تجديد تلقائيّ',
                  en: 'For an exam that is close, with no auto-renewal',
                  ru: 'Для близкого экзамена, без автопродления',
                  tr: 'Yaklaşan sınav için, otomatik yenileme yok' },
        },
        {
          id: 'examsim_monthly',
          // 24.99 in live mode, read off the owner's own screenshot of the
          // Stripe price page on 2026-12-01 and approved by him. It was
          // 19.99 in test mode. Stripe is the price; this line only repeats
          // it, which is the whole rule this file keeps.
          amount: 24.99,
          days: 30,
          label: { ar: 'شهر', en: 'One month', ru: 'Месяц', tr: 'Bir ay' },
          per: { ar: 'لشهر', en: 'for one month', ru: 'на месяц', tr: 'bir ay için' },
          note: { ar: 'وقتٌ للاستعداد فعلاً، بلا تجديد تلقائيّ',
                  en: 'Time to actually prepare, with no auto-renewal',
                  ru: 'Время действительно подготовиться, без автопродления',
                  tr: 'Gerçekten hazırlanmak için zaman, otomatik yenileme yok' },
          compareWith: 'examsim_biweekly',
          compareLabel: { ar: 'مقارنةً بأسبوعين مرّتين', en: 'versus two fortnights',
                          ru: 'по сравнению с двумя двухнедельными', tr: 'iki kez iki haftaya kıyasla' },
          badge: { ar: 'الأكثر اختياراً', en: 'Most chosen', ru: 'Чаще всего выбирают', tr: 'En çok seçilen' },
        },
      ],
    },
    {
      id: 'constitution',
      icon: '⚖️',
      renews: false,
      name: { ar: 'امتحان الدستور',
              en: 'Constitution exam',
              ru: 'Экзамен по Конституции',
              tr: 'Anayasa sınavı' },
      tagline: { ar: 'امتحان الدستور وحده، لمن يحتاجه دون غيره.',
                 en: 'The constitution exam on its own, for whoever needs only that.',
                 ru: 'Только экзамен по Конституции, для тех, кому нужен именно он.',
                 tr: 'Yalnızca anayasa sınavı, sadece onu isteyenler için.' },
      features: F_CON,
      // One length, so no switch is drawn at all. A control with a single
      // choice is a control that asks a question it has already answered.
      options: [
        {
          id: 'constitution_monthly',
          // 12.99 in live mode (owner's screenshot, 2026-12-01). It was
          // 4.99 in test mode.
          amount: 12.99,
          days: 30,
          label: { ar: 'شهر', en: 'One month', ru: 'Месяц', tr: 'Bir ay' },
          per: { ar: 'لشهر', en: 'for one month', ru: 'на месяц', tr: 'bir ay için' },
          note: { ar: 'دفعةٌ واحدة، بلا تجديد تلقائيّ',
                  en: 'A single payment, with no auto-renewal',
                  ru: 'Разовый платёж, без автопродления',
                  tr: 'Tek ödeme, otomatik yenileme yok' },
        },
      ],
    },
  ];

  root.KK_PLANS = { features: { learn: F_LEARN, exam: F_EXAM, con: F_CON }, products: PRODUCTS };
})(window);
