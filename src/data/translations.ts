export type Lang = 'en' | 'ar';

const translations: Record<string, Record<Lang, string>> = {
  // Nav
  'nav.dashboard': { en: 'Dashboard', ar: 'لوحة القيادة' },
  'nav.grammar': { en: 'Grammar', ar: 'القواعد' },
  'nav.vocabulary': { en: 'Vocabulary', ar: 'المفردات' },
  'nav.memorize': { en: 'Memorize', ar: 'الحفظ' },
  'nav.practice': { en: 'Practice', ar: 'التمرين' },
  'nav.quiz': { en: 'Quiz', ar: 'اختبار' },
  'nav.review': { en: 'Review', ar: 'مراجعة' },
  'nav.progress': { en: 'Progress', ar: 'التقدم' },
  'nav.pricing': { en: 'Pricing', ar: 'الأسعار' },
  'nav.profile': { en: 'Profile', ar: 'الملف الشخصي' },

  // Auth
  'auth.login': { en: 'Log in', ar: 'تسجيل الدخول' },
  'auth.signup': { en: 'Sign up', ar: 'إنشاء حساب' },
  'auth.logout': { en: 'Log out', ar: 'تسجيل الخروج' },
  'auth.email': { en: 'Email address', ar: 'البريد الإلكتروني' },
  'auth.password': { en: 'Password', ar: 'كلمة المرور' },
  'auth.name': { en: 'Full name', ar: 'الاسم الكامل' },
  'auth.guest': { en: 'Continue as Guest', ar: 'المتابعة كضيف' },
  'auth.have_account': { en: 'Already have an account?', ar: 'لديك حساب بالفعل؟' },
  'auth.no_account': { en: "Don't have an account?", ar: 'ليس لديك حساب؟' },
  'auth.welcome': { en: 'Welcome to Smart Korean', ar: 'مرحباً في كوري الذكي' },
  'auth.welcome_sub': { en: 'Master Korean with smart learning tools', ar: 'إتقان اللغة الكورية بأدوات تعلم ذكية' },

  // Dashboard
  'dash.continue': { en: 'Continue Learning', ar: 'متابعة التعلم' },
  'dash.streak': { en: 'Day Streak', ar: 'سلسلة الأيام' },
  'dash.lessons_done': { en: 'Lessons Done', ar: 'الدروس المكتملة' },
  'dash.words_learned': { en: 'Words Learned', ar: 'الكلمات المتعلمة' },
  'dash.accuracy': { en: 'Accuracy', ar: 'الدقة' },
  'dash.daily_sentence': { en: 'Sentence of the Day', ar: 'جملة اليوم' },
  'dash.todays_plan': { en: "Today's Plan", ar: 'خطة اليوم' },

  // Grammar
  'grammar.title': { en: 'Grammar', ar: 'القواعد' },
  'grammar.subtitle': { en: 'Korean grammar lessons aligned with KIIP curriculum', ar: 'دروس قواعد اللغة الكورية' },
  'grammar.all': { en: 'All', ar: 'الكل' },
  'grammar.beginner': { en: 'Beginner', ar: 'مبتدئ' },
  'grammar.intermediate': { en: 'Intermediate', ar: 'متوسط' },
  'grammar.advanced': { en: 'Advanced', ar: 'متقدم' },
  'grammar.completed': { en: 'Completed', ar: 'مكتمل' },
  'grammar.mark_complete': { en: 'Mark as Complete', ar: 'تحديد كمكتمل' },
  'grammar.explanation': { en: 'Explanation', ar: 'الشرح' },
  'grammar.examples': { en: 'Examples', ar: 'الأمثلة' },
  'grammar.tips': { en: 'Tips', ar: 'نصائح' },
  'grammar.structure': { en: 'Structure', ar: 'الهيكل' },
  'grammar.ai_explain': { en: 'Explain Simply', ar: 'اشرح ببساطة' },

  // Vocab
  'vocab.title': { en: 'Vocabulary', ar: 'المفردات' },
  'vocab.flip': { en: 'Tap to flip', ar: 'اضغط للقلب' },
  'vocab.next': { en: 'Next', ar: 'التالي' },
  'vocab.prev': { en: 'Previous', ar: 'السابق' },
  'vocab.add_review': { en: 'Add to Review', ar: 'أضف للمراجعة' },
  'vocab.in_deck': { en: 'In Review Deck', ar: 'في قائمة المراجعة' },
  'vocab.card_of': { en: 'of', ar: 'من' },

  // Memorize
  'mem.title': { en: 'Memorize', ar: 'الحفظ' },
  'mem.subtitle': { en: 'Learn words in 3 stages', ar: 'تعلم الكلمات في 3 مراحل' },
  'mem.stage_see': { en: 'See', ar: 'شاهد' },
  'mem.stage_recall': { en: 'Recall', ar: 'تذكر' },
  'mem.stage_produce': { en: 'Produce', ar: 'أنتج' },
  'mem.check': { en: 'Check', ar: 'تحقق' },
  'mem.correct': { en: 'Correct!', ar: '!صحيح' },
  'mem.incorrect': { en: 'Incorrect', ar: 'خطأ' },
  'mem.got_it': { en: 'Got it', ar: 'فهمت' },
  'mem.next_word': { en: 'Next Word', ar: 'الكلمة التالية' },

  // Practice
  'practice.title': { en: 'Daily Practice', ar: 'التمرين اليومي' },
  'practice.subtitle': { en: 'Build Korean sentences', ar: 'ابنِ جملاً كورية' },
  'practice.build': { en: 'Build the sentence', ar: 'ابنِ الجملة' },
  'practice.hint': { en: 'Show hint', ar: 'إظهار التلميح' },
  'practice.submit': { en: 'Submit', ar: 'تقديم' },

  // Quiz
  'quiz.title': { en: 'Quiz', ar: 'اختبار' },
  'quiz.select_lesson': { en: 'Select a lesson', ar: 'اختر درساً' },
  'quiz.questions': { en: 'questions', ar: 'أسئلة' },
  'quiz.complete': { en: 'Quiz Complete', ar: 'الاختبار مكتمل' },
  'quiz.score': { en: 'Score', ar: 'النتيجة' },
  'quiz.try_again': { en: 'Try Again', ar: 'حاول مرة أخرى' },

  // Review
  'review.title': { en: 'Review', ar: 'مراجعة' },
  'review.no_cards': { en: 'No cards to review', ar: 'لا توجد بطاقات للمراجعة' },
  'review.add_starter': { en: 'Add starter words', ar: 'أضف كلمات البداية' },
  'review.session_done': { en: 'Session Complete', ar: 'الجلسة مكتملة' },
  'review.again': { en: 'Again', ar: 'مرة أخرى' },
  'review.hard': { en: 'Hard', ar: 'صعب' },
  'review.good': { en: 'Good', ar: 'جيد' },
  'review.easy': { en: 'Easy', ar: 'سهل' },
  'review.how_well': { en: 'How well did you remember?', ar: 'مدى تذكرك؟' },

  // Progress
  'progress.title': { en: 'Progress', ar: 'التقدم' },
  'progress.mastery': { en: 'Overall Mastery', ar: 'الإتقان العام' },
  'progress.level_progress': { en: 'Level Progress', ar: 'تقدم المستوى' },
  'progress.activity': { en: 'Study Activity', ar: 'نشاط الدراسة' },
  'progress.srs_stats': { en: 'SRS Stats', ar: 'إحصائيات المراجعة' },

  // Pricing
  'pricing.title': { en: 'Choose Your Plan', ar: 'اختر خطتك' },
  'pricing.subtitle': { en: 'Start free, upgrade when ready', ar: 'ابدأ مجاناً، قم بالترقية عندما تكون جاهزاً' },
  'pricing.free': { en: 'Free', ar: 'مجاني' },
  'pricing.pro': { en: 'Pro', ar: 'برو' },
  'pricing.premium': { en: 'Premium', ar: 'بريميوم' },
  'pricing.month': { en: '/month', ar: '/شهر' },
  'pricing.current': { en: 'Current Plan', ar: 'الخطة الحالية' },
  'pricing.upgrade': { en: 'Upgrade', ar: 'ترقية' },
  'pricing.popular': { en: 'Most Popular', ar: 'الأكثر شعبية' },
  'pricing.start_free': { en: 'Get Started Free', ar: 'ابدأ مجاناً' },

  // Common
  'common.back': { en: 'Back', ar: 'رجوع' },
  'common.save': { en: 'Save', ar: 'حفظ' },
  'common.cancel': { en: 'Cancel', ar: 'إلغاء' },
  'common.loading': { en: 'Loading...', ar: '...جارٍ التحميل' },
  'common.of': { en: 'of', ar: 'من' },
  'common.level': { en: 'Level', ar: 'المستوى' },
  'common.lesson': { en: 'Lesson', ar: 'درس' },
  'common.pro_feature': { en: 'Pro Feature', ar: 'ميزة برو' },
  'common.play': { en: 'Play pronunciation', ar: 'تشغيل النطق' },
  'common.slow': { en: 'Slow', ar: 'بطيء' },
};

export function t(key: string, lang: Lang): string {
  return translations[key]?.[lang] || key;
}

export function isRTL(lang: Lang): boolean {
  return lang === 'ar';
}
