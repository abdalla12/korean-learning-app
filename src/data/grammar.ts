export interface GrammarExample {
  korean: string;
  english: string;
  arabic: string;
  romanization: string;
}

export interface GrammarLesson {
  id: string;
  title: string;
  titleKorean: string;
  titleArabic: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  levelNumber: number;
  description: string;
  descriptionAr: string;
  explanation: string;
  explanationAr: string;
  structure: string;
  examples: GrammarExample[];
  tips: string[];
  tipsAr: string[];
  conjugationNote?: string;
  order: number;
}

export const grammarLessons: GrammarLesson[] = [
  {
    id: 'b1-particles', title: 'Subject & Topic Particles', titleKorean: '주격 조사와 보조사', titleArabic: 'أدوات الموضوع والفاعل',
    level: 'beginner', levelNumber: 1, order: 1,
    description: 'Learn the essential particles 은/는 (topic) and 이/가 (subject)',
    descriptionAr: 'تعلم الأدوات الأساسية 은/는 (الموضوع) و 이/가 (الفاعل)',
    explanation: '은/는 marks the topic of a sentence — what you\'re talking about. 이/가 marks the grammatical subject — who does the action. Use 은 after consonants and 는 after vowels. Use 이 after consonants and 가 after vowels.',
    explanationAr: 'تُحدد 은/는 موضوع الجملة. بينما تُحدد 이/가 الفاعل النحوي. استخدم 은 بعد الصوامت و는 بعد الصوائت. استخدم 이 بعد الصوامت و가 بعد الصوائت.',
    structure: 'Noun + 은/는 (topic) | Noun + 이/가 (subject)',
    examples: [
      { korean: '저는 학생이에요.', english: 'I am a student.', arabic: 'أنا طالب.', romanization: 'Jeo-neun haksaeng-ieyo.' },
      { korean: '날씨가 좋아요.', english: 'The weather is nice.', arabic: 'الطقس جميل.', romanization: 'Nalssi-ga joayo.' },
      { korean: '이것은 책이에요.', english: 'This is a book.', arabic: 'هذا كتاب.', romanization: 'Igeos-eun chaeg-ieyo.' },
      { korean: '고양이가 귀여워요.', english: 'The cat is cute.', arabic: 'القطة لطيفة.', romanization: 'Goyangi-ga gwiyeowoyo.' },
    ],
    tips: ['은/는 introduces or contrasts topics: "As for me..."', '이/가 emphasizes the subject or introduces new info', 'When answering "who?" questions, use 이/가'],
    tipsAr: ['تستخدم 은/는 لعرض أو مقارنة المواضيع', 'تؤكد 이/가 على الفاعل أو تقدم معلومات جديدة', 'عند الإجابة عن أسئلة "من؟"، استخدم 이/가'],
  },
  {
    id: 'b2-object-particle', title: 'Object Particle 을/를', titleKorean: '목적격 조사 을/를', titleArabic: 'أداة المفعول به 을/를',
    level: 'beginner', levelNumber: 1, order: 2,
    description: 'Mark the object of a verb using 을/를',
    descriptionAr: 'تحديد المفعول به باستخدام 을/를',
    explanation: 'The object particle marks what the action is done to. Use 을 after consonants and 를 after vowels.',
    explanationAr: 'تحدد أداة المفعول به ما يقع عليه الفعل. استخدم 을 بعد الصوامت و를 بعد الصوائت.',
    structure: 'Noun + 을/를 + Verb',
    examples: [
      { korean: '밥을 먹어요.', english: 'I eat rice.', arabic: 'آكل الأرز.', romanization: 'Bab-eul meogeoyo.' },
      { korean: '커피를 마셔요.', english: 'I drink coffee.', arabic: 'أشرب القهوة.', romanization: 'Keopi-reul masyeoyo.' },
      { korean: '한국어를 공부해요.', english: 'I study Korean.', arabic: 'أدرس الكورية.', romanization: 'Hangugeo-reul gongbuhaeyo.' },
      { korean: '음악을 들어요.', english: 'I listen to music.', arabic: 'أستمع إلى الموسيقى.', romanization: 'Eumag-eul deureoyo.' },
    ],
    tips: ['In casual speech, 을/를 is often dropped', 'Objects always come before verbs in Korean'],
    tipsAr: ['في الكلام العادي، غالباً ما تُحذف 을/를', 'المفعول به يأتي دائماً قبل الفعل في الكورية'],
  },
  {
    id: 'b3-present-tense', title: 'Present Tense ~아/어요', titleKorean: '현재 시제 ~아/어요', titleArabic: 'المضارع ~아/어요',
    level: 'beginner', levelNumber: 1, order: 3,
    description: 'Conjugate verbs in the polite present tense',
    descriptionAr: 'تصريف الأفعال في المضارع المهذب',
    explanation: 'Take the verb stem and add 아요 (if the last vowel is ㅏ or ㅗ) or 어요 (for other vowels). 하다 verbs become 해요.',
    explanationAr: 'خذ جذر الفعل وأضف 아요 (إذا كان آخر حرف علة ㅏ أو ㅗ) أو 어요 (لباقي حروف العلة). أفعال 하다 تصبح 해요.',
    structure: 'Verb stem + 아요/어요',
    examples: [
      { korean: '가다 → 가요', english: 'to go → go(es)', arabic: 'يذهب ← يذهب', romanization: 'gada → gayo' },
      { korean: '먹다 → 먹어요', english: 'to eat → eat(s)', arabic: 'يأكل ← يأكل', romanization: 'meokda → meogeoyo' },
      { korean: '공부하다 → 공부해요', english: 'to study → study/studies', arabic: 'يدرس ← يدرس', romanization: 'gongbuhada → gongbuhaeyo' },
    ],
    tips: ['ㅏ/ㅗ vowels → 아요, everything else → 어요', '하다 always becomes 해요'],
    tipsAr: ['حروف العلة ㅏ/ㅗ → 아요، البقية → 어요', '하다 تصبح دائماً 해요'],
    conjugationNote: 'Remove 다 from dictionary form to get the stem.',
  },
  {
    id: 'b4-past-tense', title: 'Past Tense ~았/었어요', titleKorean: '과거 시제 ~았/었어요', titleArabic: 'الماضي ~았/었어요',
    level: 'beginner', levelNumber: 1, order: 4,
    description: 'Express past actions with the polite past tense',
    descriptionAr: 'التعبير عن أفعال ماضية بالصيغة المهذبة',
    explanation: 'Add 았어요 (if last vowel is ㅏ or ㅗ) or 었어요 (other vowels). 하다 becomes 했어요.',
    explanationAr: 'أضف 았어요 (إذا كان آخر حرف علة ㅏ أو ㅗ) أو 었어요 (حروف علة أخرى). 하다 تصبح 했어요.',
    structure: 'Verb stem + 았어요/었어요',
    examples: [
      { korean: '어제 영화를 봤어요.', english: 'I watched a movie yesterday.', arabic: 'شاهدت فيلماً بالأمس.', romanization: 'Eoje yeonghwa-reul bwasseoyo.' },
      { korean: '한국에 갔어요.', english: 'I went to Korea.', arabic: 'ذهبت إلى كوريا.', romanization: 'Hanguge gasseoyo.' },
      { korean: '아침을 먹었어요.', english: 'I ate breakfast.', arabic: 'أكلت الفطور.', romanization: 'Achimeul meogeosseoyo.' },
    ],
    tips: ['Same vowel harmony as present tense, just add ㅆ', '보다 → 봤어요 (contraction)'],
    tipsAr: ['نفس قاعدة الانسجام الصوتي مع إضافة ㅆ', '보다 → 봤어요 (اختصار)'],
  },
  {
    id: 'b5-location', title: 'Location Particles 에/에서', titleKorean: '장소 조사 에/에서', titleArabic: 'أدوات المكان 에/에서',
    level: 'beginner', levelNumber: 1, order: 5,
    description: 'Indicate location and direction with 에 and 에서',
    descriptionAr: 'الإشارة إلى المكان والاتجاه باستخدام 에 و 에서',
    explanation: '에 indicates direction/destination or static location. 에서 indicates where an action takes place.',
    explanationAr: 'تشير 에 إلى الاتجاه أو الموقع الثابت. تشير 에서 إلى مكان حدوث الفعل.',
    structure: 'Place + 에 (direction) | Place + 에서 (action location)',
    examples: [
      { korean: '학교에 가요.', english: 'I go to school.', arabic: 'أذهب إلى المدرسة.', romanization: 'Hakgyo-e gayo.' },
      { korean: '집에 있어요.', english: "I'm at home.", arabic: 'أنا في البيت.', romanization: 'Jib-e isseoyo.' },
      { korean: '도서관에서 공부해요.', english: 'I study at the library.', arabic: 'أدرس في المكتبة.', romanization: 'Doseogwan-eseo gongbuhaeyo.' },
    ],
    tips: ['Motion verbs (가다, 오다) use 에', 'Action verbs (먹다, 공부하다) use 에서'],
    tipsAr: ['أفعال الحركة (가다, 오다) تستخدم 에', 'أفعال الفعل (먹다, 공부하다) تستخدم 에서'],
  },
  {
    id: 'b6-want-to', title: 'Want to ~고 싶다', titleKorean: '희망 표현 ~고 싶다', titleArabic: 'التعبير عن الرغبة ~고 싶다',
    level: 'beginner', levelNumber: 2, order: 6,
    description: 'Express desires and wants',
    descriptionAr: 'التعبير عن الرغبات',
    explanation: 'Attach ~고 싶다 to a verb stem to say "I want to..."',
    explanationAr: 'أضف ~고 싶다 إلى جذر الفعل للقول "أريد أن..."',
    structure: 'Verb stem + 고 싶어요',
    examples: [
      { korean: '여행을 가고 싶어요.', english: 'I want to go traveling.', arabic: 'أريد أن أسافر.', romanization: 'Yeohaeng-eul gago sipeoyo.' },
      { korean: '한국 음식을 먹고 싶어요.', english: 'I want to eat Korean food.', arabic: 'أريد أن آكل طعاماً كورياً.', romanization: 'Hanguk eumsig-eul meokgo sipeoyo.' },
    ],
    tips: ['Only for first/second person in statements', 'For third person, use ~고 싶어해요'],
    tipsAr: ['فقط للمتكلم والمخاطب في الجمل الخبرية', 'للغائب، استخدم ~고 싶어해요'],
  },
  {
    id: 'b7-negation', title: 'Negation 안/~지 않다', titleKorean: '부정 표현 안/~지 않다', titleArabic: 'النفي 안/~지 않다',
    level: 'beginner', levelNumber: 2, order: 7,
    description: 'Two ways to negate verbs and adjectives',
    descriptionAr: 'طريقتان لنفي الأفعال والصفات',
    explanation: 'Short form: 안 before verb. Long form: verb stem + 지 않다.',
    explanationAr: 'الصيغة القصيرة: 안 قبل الفعل. الصيغة الطويلة: جذر الفعل + 지 않다.',
    structure: '안 + Verb | Verb stem + 지 않아요',
    examples: [
      { korean: '안 먹어요.', english: "I don't eat.", arabic: 'لا آكل.', romanization: 'An meogeoyo.' },
      { korean: '먹지 않아요.', english: "I don't eat. (formal)", arabic: 'لا آكل. (رسمي)', romanization: 'Meokji anayo.' },
    ],
    tips: ['하다 verbs: 안 goes before 하다', 'Long form preferred in writing'],
    tipsAr: ['أفعال 하다: 안 تأتي قبل 하다', 'الصيغة الطويلة مفضلة في الكتابة'],
  },
  {
    id: 'i1-connectors', title: 'Connecting Sentences ~고, ~지만', titleKorean: '연결어미 ~고, ~지만', titleArabic: 'ربط الجمل ~고, ~지만',
    level: 'intermediate', levelNumber: 3, order: 8,
    description: 'Join sentences with "and" and "but"',
    descriptionAr: 'ربط الجمل بـ "و" و "لكن"',
    explanation: '~고 connects actions ("and"). ~지만 creates contrast ("but").',
    explanationAr: '~고 تربط الأفعال ("و"). ~지만 تُنشئ تناقضاً ("لكن").',
    structure: 'Verb stem + 고 (and) | Verb stem + 지만 (but)',
    examples: [
      { korean: '밥을 먹고 커피를 마셨어요.', english: 'I ate and drank coffee.', arabic: 'أكلت وشربت القهوة.', romanization: 'Bab-eul meokgo keopi-reul masyeosseoyo.' },
      { korean: '한국어는 어렵지만 재미있어요.', english: 'Korean is hard but fun.', arabic: 'الكورية صعبة لكنها ممتعة.', romanization: 'Hangugeo-neun eoryeopjiman jaemiisseoyo.' },
    ],
    tips: ['~고 can list multiple actions', '~지만 shows unexpected contrast'],
    tipsAr: ['~고 يمكن أن تسرد عدة أفعال', '~지만 تُظهر تناقضاً غير متوقع'],
  },
  {
    id: 'i2-because', title: 'Because ~(으)니까 / ~아/어서', titleKorean: '이유 표현', titleArabic: 'التعبير عن السبب',
    level: 'intermediate', levelNumber: 3, order: 9,
    description: 'Give reasons using two different cause patterns',
    descriptionAr: 'إعطاء الأسباب باستخدام نمطين مختلفين',
    explanation: '~아/어서 gives a natural reason. ~(으)니까 gives a strong reason and can be used with commands.',
    explanationAr: '~아/어서 تُعطي سبباً طبيعياً. ~(으)니까 تُعطي سبباً قوياً ويمكن استخدامها مع الأوامر.',
    structure: 'Verb stem + 아/어서 | Verb stem + (으)니까',
    examples: [
      { korean: '배가 고파서 밥을 먹었어요.', english: 'I ate because I was hungry.', arabic: 'أكلت لأنني كنت جائعاً.', romanization: 'Baega gopaseo bab-eul meogeosseoyo.' },
      { korean: '비가 오니까 우산을 가져가세요.', english: "It's raining, so take an umbrella.", arabic: 'المطر ينزل، لذا خذ مظلة.', romanization: 'Bi-ga onikka usan-eul gajyeogaseyo.' },
    ],
    tips: ['~아/어서 cannot be used with imperatives', '~(으)니까 can be used with commands'],
    tipsAr: ['لا يمكن استخدام ~아/어서 مع الأوامر', 'يمكن استخدام ~(으)니까 مع الأوامر'],
  },
  {
    id: 'i3-can-cannot', title: 'Can/Cannot ~(으)ㄹ 수 있다/없다', titleKorean: '가능 표현', titleArabic: 'التعبير عن القدرة',
    level: 'intermediate', levelNumber: 3, order: 10,
    description: 'Express ability and inability',
    descriptionAr: 'التعبير عن القدرة وعدم القدرة',
    explanation: 'Use ~(으)ㄹ 수 있다 for "can" and ~(으)ㄹ 수 없다 for "cannot".',
    explanationAr: 'استخدم ~(으)ㄹ 수 있다 لـ "يستطيع" و ~(으)ㄹ 수 없다 لـ "لا يستطيع".',
    structure: 'Verb stem + (으)ㄹ 수 있어요/없어요',
    examples: [
      { korean: '한국어를 말할 수 있어요.', english: 'I can speak Korean.', arabic: 'أستطيع التحدث بالكورية.', romanization: 'Hangugeo-reul malhal su isseoyo.' },
      { korean: '매운 음식을 먹을 수 없어요.', english: "I can't eat spicy food.", arabic: 'لا أستطيع أكل الطعام الحار.', romanization: 'Maeun eumsig-eul meogeul su eopseoyo.' },
    ],
    tips: ['Also expressible with 못 + verb', 'ㄹ ending stems just add 수'],
    tipsAr: ['يمكن التعبير أيضاً بـ 못 + الفعل', 'الجذور المنتهية بـ ㄹ تُضاف 수 مباشرة'],
  },
  {
    id: 'i4-future-tense', title: 'Future Tense ~(으)ㄹ 거예요', titleKorean: '미래 시제', titleArabic: 'المستقبل ~(으)ㄹ 거예요',
    level: 'intermediate', levelNumber: 3, order: 11,
    description: 'Talk about future plans and predictions',
    descriptionAr: 'التحدث عن الخطط والتوقعات المستقبلية',
    explanation: 'Attach ~(으)ㄹ 거예요 to the verb stem for future tense.',
    explanationAr: 'أضف ~(으)ㄹ 거예요 إلى جذر الفعل للمستقبل.',
    structure: 'Verb stem + (으)ㄹ 거예요',
    examples: [
      { korean: '내일 서울에 갈 거예요.', english: "I'm going to Seoul tomorrow.", arabic: 'سأذهب إلى سيول غداً.', romanization: 'Naeil seoul-e gal geoyeyo.' },
      { korean: '비가 올 거예요.', english: "It's going to rain.", arabic: 'ستمطر.', romanization: 'Bi-ga ol geoyeyo.' },
    ],
    tips: ['Similar to "going to" in English', 'Can express both plans and predictions'],
    tipsAr: ['مشابه لـ "سوف" في العربية', 'يمكن التعبير عن الخطط والتوقعات'],
  },
  {
    id: 'i5-honorific', title: 'Honorific Speech ~(으)시', titleKorean: '존댓말 ~(으)시', titleArabic: 'الكلام التشريفي ~(으)시',
    level: 'intermediate', levelNumber: 3, order: 12,
    description: 'Show respect when talking about elders',
    descriptionAr: 'إظهار الاحترام عند الحديث عن الكبار',
    explanation: 'Insert ~(으)시 after the verb stem to honor the subject.',
    explanationAr: 'أدخل ~(으)시 بعد جذر الفعل لتكريم الفاعل.',
    structure: 'Verb stem + (으)시 + ending',
    examples: [
      { korean: '어머니가 요리하세요.', english: 'Mother cooks. (honorific)', arabic: 'الأم تطبخ. (تشريفي)', romanization: 'Eomeoni-ga yorihaseyo.' },
      { korean: '선생님이 가르치세요.', english: 'The teacher teaches. (honorific)', arabic: 'المعلم يُدرّس. (تشريفي)', romanization: 'Seonsaengnim-i gareuchiseyo.' },
    ],
    tips: ['Never use ~시 about yourself', 'Special forms: 먹다→드시다, 자다→주무시다'],
    tipsAr: ['لا تستخدم ~시 عن نفسك أبداً', 'أشكال خاصة: 먹다→드시다, 자다→주무시다'],
  },
  {
    id: 'i6-conditional', title: 'If/When ~(으)면', titleKorean: '조건 표현 ~(으)면', titleArabic: 'الشرط ~(으)면',
    level: 'intermediate', levelNumber: 3, order: 13,
    description: 'Express conditions and hypothetical situations',
    descriptionAr: 'التعبير عن الشروط والمواقف الافتراضية',
    explanation: 'Attach ~(으)면 to the verb stem for "if/when".',
    explanationAr: 'أضف ~(으)면 إلى جذر الفعل للتعبير عن "إذا/عندما".',
    structure: 'Verb stem + (으)면',
    examples: [
      { korean: '시간이 있으면 같이 가요.', english: "If you have time, let's go together.", arabic: 'إذا كان لديك وقت، لنذهب معاً.', romanization: 'Sigan-i isseumyeon gachi gayo.' },
      { korean: '비가 오면 집에 있을 거예요.', english: "If it rains, I'll stay home.", arabic: 'إذا أمطرت، سأبقى في البيت.', romanization: 'Bi-ga omyeon jib-e isseul geoyeyo.' },
    ],
    tips: ['Can mean both "if" and "when"', 'Often paired with future tense'],
    tipsAr: ['يمكن أن تعني "إذا" و "عندما"', 'غالباً ما تقترن بالمستقبل'],
  },
  {
    id: 'i7-experience', title: 'Experience ~아/어 본 적이 있다', titleKorean: '경험 표현', titleArabic: 'التعبير عن التجربة',
    level: 'intermediate', levelNumber: 3, order: 14,
    description: 'Talk about past experiences',
    descriptionAr: 'التحدث عن التجارب الماضية',
    explanation: 'Use ~아/어 본 적이 있다 for "have ever done something".',
    explanationAr: 'استخدم ~아/어 본 적이 있다 للتعبير عن "هل سبق لك أن...".',
    structure: 'Verb stem + 아/어 본 적이 있어요/없어요',
    examples: [
      { korean: '한국에 가 본 적이 있어요.', english: 'I have been to Korea.', arabic: 'سبق لي أن ذهبت إلى كوريا.', romanization: 'Hanguge ga bon jeogi isseoyo.' },
      { korean: '김치를 만들어 본 적이 없어요.', english: "I've never made kimchi.", arabic: 'لم يسبق لي أن صنعت الكيمتشي.', romanization: 'Gimchi-reul mandeureo bon jeogi eopseoyo.' },
    ],
    tips: ['Shorter form: ~아/어 봤어요', 'Very useful in KIIP speaking tests'],
    tipsAr: ['الصيغة الأقصر: ~아/어 봤어요', 'مفيدة جداً في اختبارات KIIP الشفوية'],
  },
  {
    id: 'a1-passive', title: 'Passive Voice ~이/히/리/기', titleKorean: '피동 표현', titleArabic: 'المبني للمجهول',
    level: 'advanced', levelNumber: 4, order: 15,
    description: 'Express actions happening to the subject',
    descriptionAr: 'التعبير عن الأفعال التي تقع على الفاعل',
    explanation: 'Korean has no single passive pattern. Suffixes ~이, ~히, ~리, or ~기 are added per verb.',
    explanationAr: 'ليس للكورية نمط واحد للمبني للمجهول. تُضاف اللواحق ~이, ~히, ~리, أو ~기 حسب الفعل.',
    structure: 'Verb stem + 이/히/리/기',
    examples: [
      { korean: '문이 닫혔어요.', english: 'The door was closed.', arabic: 'الباب أُغلق.', romanization: 'Mun-i dathyeosseoyo.' },
      { korean: '이 노래가 많이 들려요.', english: 'This song is often heard.', arabic: 'هذه الأغنية تُسمع كثيراً.', romanization: 'I norae-ga mani deullyeoyo.' },
    ],
    tips: ['Memorize common pairs: 닫다→닫히다, 보다→보이다', 'Some verbs use ~아/어지다 instead'],
    tipsAr: ['احفظ الأزواج الشائعة: 닫다→닫히다, 보다→보이다', 'بعض الأفعال تستخدم ~아/어지다 بدلاً'],
  },
  {
    id: 'a2-causative', title: 'Causative ~게 하다', titleKorean: '사동 표현', titleArabic: 'صيغة السببية ~게 하다',
    level: 'advanced', levelNumber: 4, order: 16,
    description: 'Make or let someone do something',
    descriptionAr: 'جعل أو السماح لشخص بفعل شيء',
    explanation: 'Attach ~게 하다 to a verb stem to express making/letting someone do something.',
    explanationAr: 'أضف ~게 하다 إلى جذر الفعل للتعبير عن جعل أو السماح لشخص بفعل شيء.',
    structure: 'Verb stem + 게 하다',
    examples: [
      { korean: '아이를 공부하게 했어요.', english: 'I made the child study.', arabic: 'جعلت الطفل يدرس.', romanization: 'Ai-reul gongbuhage haesseoyo.' },
      { korean: '친구를 웃게 했어요.', english: 'I made my friend laugh.', arabic: 'جعلت صديقي يضحك.', romanization: 'Chingu-reul utge haesseoyo.' },
    ],
    tips: ['Context determines "make" vs "let"', 'Some verbs have special causative forms'],
    tipsAr: ['السياق يحدد "جعل" أو "سمح"', 'بعض الأفعال لها أشكال سببية خاصة'],
  },
  {
    id: 'a3-reported-speech', title: 'Reported Speech ~다고 하다', titleKorean: '간접화법', titleArabic: 'الكلام المنقول ~다고 하다',
    level: 'advanced', levelNumber: 4, order: 17,
    description: 'Quote what someone said indirectly',
    descriptionAr: 'نقل كلام شخص بشكل غير مباشر',
    explanation: 'Statements: ~(ㄴ/는)다고. Questions: ~(느)냐고. Commands: ~(으)라고. Suggestions: ~자고.',
    explanationAr: 'الخبر: ~(ㄴ/는)다고. الاستفهام: ~(느)냐고. الأمر: ~(으)라고. الاقتراح: ~자고.',
    structure: 'Statement + 다고/냐고/라고/자고 + 하다',
    examples: [
      { korean: '친구가 바쁘다고 했어요.', english: 'My friend said they are busy.', arabic: 'قال صديقي إنه مشغول.', romanization: 'Chingu-ga bappeudago haesseoyo.' },
      { korean: '같이 가자고 했어요.', english: 'They suggested we go together.', arabic: 'اقترح أن نذهب معاً.', romanization: 'Gachi gajago haesseoyo.' },
    ],
    tips: ['One of the hardest grammar points', 'Essential for KIIP Level 4-5'],
    tipsAr: ['من أصعب النقاط النحوية', 'أساسي لمستوى KIIP 4-5'],
  },
  {
    id: 'a4-despite', title: 'Despite ~(으)ㄴ/는데도', titleKorean: '양보 표현', titleArabic: 'التعبير عن الرغم ~(으)ㄴ/는데도',
    level: 'advanced', levelNumber: 4, order: 18,
    description: 'Express "despite" or "even though"',
    descriptionAr: 'التعبير عن "بالرغم من" أو "على الرغم من"',
    explanation: 'Use ~(으)ㄴ/는데도 for "despite/even though".',
    explanationAr: 'استخدم ~(으)ㄴ/는데도 للتعبير عن "بالرغم من".',
    structure: 'Verb stem + 는데도 | Adj stem + (으)ㄴ데도',
    examples: [
      { korean: '비가 오는데도 나갔어요.', english: 'Even though it was raining, I went out.', arabic: 'رغم المطر، خرجت.', romanization: 'Bi-ga oneundedo nagasseoyo.' },
    ],
    tips: ['Stronger than ~지만', 'Emphasizes unexpected result'],
    tipsAr: ['أقوى من ~지만', 'تؤكد على النتيجة غير المتوقعة'],
  },
  {
    id: 'a5-formal', title: 'Formal Speech 합쇼체', titleKorean: '격식체 합쇼체', titleArabic: 'الكلام الرسمي 합쇼체',
    level: 'advanced', levelNumber: 5, order: 19,
    description: 'Master formal Korean speech level',
    descriptionAr: 'إتقان مستوى الكلام الرسمي في الكورية',
    explanation: 'Statements: ~(스)ㅂ니다. Questions: ~(스)ㅂ니까?',
    explanationAr: 'الخبر: ~(스)ㅂ니다. الاستفهام: ~(스)ㅂ니까؟',
    structure: 'Verb stem + (스)ㅂ니다 / (스)ㅂ니까?',
    examples: [
      { korean: '감사합니다.', english: 'Thank you. (formal)', arabic: 'شكراً لك. (رسمي)', romanization: 'Gamsahamnida.' },
      { korean: '어디에서 오셨습니까?', english: 'Where did you come from?', arabic: 'من أين أتيت؟', romanization: 'Eodieseo osyeosseumnikka?' },
    ],
    tips: ['Used for KIIP exams, job interviews', 'Consonant stems: 습니다, Vowel stems: ㅂ니다'],
    tipsAr: ['تُستخدم في اختبارات KIIP والمقابلات', 'الصوامت: 습니다، الصوائت: ㅂ니다'],
  },
  {
    id: 'a6-noun-modifier', title: 'Noun Modification ~(으)ㄴ/는/(으)ㄹ', titleKorean: '관형형', titleArabic: 'تعديل الأسماء',
    level: 'advanced', levelNumber: 5, order: 20,
    description: 'Turn verbs into noun modifiers',
    descriptionAr: 'تحويل الأفعال إلى صفات للأسماء',
    explanation: 'Past: ~(으)ㄴ. Present: ~는. Future: ~(으)ㄹ. Adjectives present: ~(으)ㄴ.',
    explanationAr: 'الماضي: ~(으)ㄴ. المضارع: ~는. المستقبل: ~(으)ㄹ. الصفات: ~(으)ㄴ.',
    structure: 'Verb + (으)ㄴ/는/(으)ㄹ + Noun',
    examples: [
      { korean: '어제 본 영화가 재미있었어요.', english: 'The movie I saw yesterday was fun.', arabic: 'الفيلم الذي شاهدته بالأمس كان ممتعاً.', romanization: 'Eoje bon yeonghwa-ga jaemiisseosseoyo.' },
      { korean: '지금 읽는 책이 좋아요.', english: "The book I'm reading is good.", arabic: 'الكتاب الذي أقرأه الآن جيد.', romanization: 'Jigeum ilkneun chaeg-i joayo.' },
    ],
    tips: ['Adjective present = verb past form', 'Critical for complex sentences'],
    tipsAr: ['المضارع للصفات = الماضي للأفعال', 'أساسي للجمل المعقدة'],
  },
];

export function getLessonById(id: string): GrammarLesson | undefined {
  return grammarLessons.find((l) => l.id === id);
}

export function getLessonsByLevel(level: GrammarLesson['level']): GrammarLesson[] {
  return grammarLessons.filter((l) => l.level === level).sort((a, b) => a.order - b.order);
}
