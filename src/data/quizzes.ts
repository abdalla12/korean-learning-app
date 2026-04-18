export interface QuizQuestion {
  id: string;
  lessonId: string;
  type: 'mcq' | 'fill-blank';
  question: string;
  questionKorean?: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  explanationKorean?: string;
}

export const quizQuestions: QuizQuestion[] = [
  // === b1-particles ===
  { id: 'q001', lessonId: 'b1-particles', type: 'mcq', question: 'Choose the correct particle: "저___ 학생이에요." (I am a student.)', options: ['이', '가', '는', '를'], correctAnswer: '는', explanation: '저 ends in a vowel, so we use 는 (topic particle).', explanationKorean: '저는 모음으로 끝나므로 "는"을 사용합니다.' },
  { id: 'q002', lessonId: 'b1-particles', type: 'fill-blank', question: 'Fill in the blank: "날씨___ 좋아요." (The weather is nice.)', correctAnswer: '가', explanation: '날씨 ends in a vowel, and we need the subject particle 가 here.', explanationKorean: '날씨는 모음으로 끝나고 주격 조사 "가"가 필요합니다.' },
  { id: 'q003', lessonId: 'b1-particles', type: 'mcq', question: 'Which particle marks the TOPIC of a sentence?', options: ['이/가', '은/는', '을/를', '에/에서'], correctAnswer: '은/는', explanation: '은/는 is the topic-marking particle in Korean.' },

  // === b2-object-particle ===
  { id: 'q004', lessonId: 'b2-object-particle', type: 'mcq', question: 'Choose the correct particle: "밥___ 먹어요." (I eat rice.)', options: ['은', '가', '를', '을'], correctAnswer: '을', explanation: '밥 ends in a consonant (ㅂ), so we use 을.', explanationKorean: '"밥"은 자음으로 끝나므로 "을"을 사용합니다.' },
  { id: 'q005', lessonId: 'b2-object-particle', type: 'fill-blank', question: 'Fill in: "커피___ 마셔요." (I drink coffee.)', correctAnswer: '를', explanation: '커피 ends in a vowel, so we use 를.' },
  { id: 'q006', lessonId: 'b2-object-particle', type: 'mcq', question: 'What does 을/를 mark in a sentence?', options: ['Subject', 'Topic', 'Object', 'Location'], correctAnswer: 'Object', explanation: '을/를 is the object particle — it marks what the action is done TO.' },

  // === b3-present-tense ===
  { id: 'q007', lessonId: 'b3-present-tense', type: 'mcq', question: 'What is the present tense of 가다 (to go)?', options: ['가요', '갔어요', '갈 거예요', '가세요'], correctAnswer: '가요', explanation: '가 + 아요 = 가요 (ㅏ vowel → 아요).' },
  { id: 'q008', lessonId: 'b3-present-tense', type: 'fill-blank', question: 'Conjugate to present tense: "공부하다 → ___"', correctAnswer: '공부해요', explanation: '하다 verbs always become 해요 in present tense.' },
  { id: 'q009', lessonId: 'b3-present-tense', type: 'mcq', question: 'Which vowel rule applies to 먹다?', options: ['ㅏ/ㅗ → 아요', 'Other vowels → 어요', '하다 → 해요', 'None'], correctAnswer: 'Other vowels → 어요', explanation: 'The stem 먹 has vowel ㅓ (not ㅏ/ㅗ), so → 먹어요.' },

  // === b4-past-tense ===
  { id: 'q010', lessonId: 'b4-past-tense', type: 'mcq', question: 'What is the past tense of 보다 (to see)?', options: ['봐요', '봤어요', '볼 거예요', '보세요'], correctAnswer: '봤어요', explanation: '보 + 았어요 contracts to 봤어요.' },
  { id: 'q011', lessonId: 'b4-past-tense', type: 'fill-blank', question: 'Put in past tense: "먹다 → ___"', correctAnswer: '먹었어요', explanation: '먹 + 었어요 = 먹었어요 (ㅓ vowel → 었어요).' },

  // === b5-location ===
  { id: 'q012', lessonId: 'b5-location', type: 'mcq', question: '"I study at the library." — Which particle? "도서관___ 공부해요."', options: ['에', '에서', '을', '는'], correctAnswer: '에서', explanation: 'Action verbs (공부하다) use 에서 for location.' },
  { id: 'q013', lessonId: 'b5-location', type: 'fill-blank', question: '"학교___ 가요." (I go to school.)', correctAnswer: '에', explanation: 'Motion verb 가다 uses 에 for direction.' },
  { id: 'q014', lessonId: 'b5-location', type: 'mcq', question: 'When do we use 에 vs 에서?', options: ['에 = action, 에서 = direction', '에 = direction/existence, 에서 = action', 'They are interchangeable', '에 = past, 에서 = present'], correctAnswer: '에 = direction/existence, 에서 = action', explanation: '에 marks direction or existence location, 에서 marks where actions happen.' },

  // === b6-want-to ===
  { id: 'q015', lessonId: 'b6-want-to', type: 'fill-blank', question: '"한국에 ___ 싶어요." (I want to go to Korea.)', correctAnswer: '가고', explanation: 'Verb stem 가 + 고 싶어요 = 가고 싶어요.' },
  { id: 'q016', lessonId: 'b6-want-to', type: 'mcq', question: 'How do you say "I want to eat"?', options: ['먹고 싶어요', '먹어 싶어요', '먹을 싶어요', '먹는 싶어요'], correctAnswer: '먹고 싶어요', explanation: 'Verb stem + 고 싶어요 expresses desire.' },

  // === b7-negation ===
  { id: 'q017', lessonId: 'b7-negation', type: 'mcq', question: 'Which is the short negation of "먹어요"?', options: ['안 먹어요', '먹지 않아요', '못 먹어요', '먹지 못해요'], correctAnswer: '안 먹어요', explanation: 'Short negation: 안 + verb.' },
  { id: 'q018', lessonId: 'b7-negation', type: 'fill-blank', question: 'Long negation: "먹___ ___." (don\'t eat)', correctAnswer: '지 않아요', explanation: 'Verb stem + 지 않아요 is the long negation.' },

  // === i1-connectors ===
  { id: 'q019', lessonId: 'i1-connectors', type: 'mcq', question: '"한국어는 어렵___ 재미있어요." (Korean is hard but fun.)', options: ['고', '지만', '서', '니까'], correctAnswer: '지만', explanation: '~지만 shows contrast: "but".' },
  { id: 'q020', lessonId: 'i1-connectors', type: 'fill-blank', question: '"밥을 먹___ 커피를 마셔요." (I eat and drink coffee.)', correctAnswer: '고', explanation: '~고 connects two actions: "and".' },

  // === i2-because ===
  { id: 'q021', lessonId: 'i2-because', type: 'mcq', question: 'Which can be used with commands/suggestions?', options: ['~아/어서', '~(으)니까', 'Both', 'Neither'], correctAnswer: '~(으)니까', explanation: 'Only ~(으)니까 can be followed by imperative or suggestive endings.' },
  { id: 'q022', lessonId: 'i2-because', type: 'fill-blank', question: '"배가 고파___ 밥을 먹었어요." (I ate because I was hungry.)', correctAnswer: '서', explanation: '~아/어서 for natural cause: 고파 + 서 = 고파서.' },

  // === i3-can-cannot ===
  { id: 'q023', lessonId: 'i3-can-cannot', type: 'mcq', question: '"I can speak Korean" — Choose the correct form:', options: ['말할 수 있어요', '말하는 수 있어요', '말해 수 있어요', '말한 수 있어요'], correctAnswer: '말할 수 있어요', explanation: 'Verb stem + (으)ㄹ 수 있어요 expresses ability.' },
  { id: 'q024', lessonId: 'i3-can-cannot', type: 'fill-blank', question: '"수영___ 수 있어요?" (Can you swim?)', correctAnswer: '할', explanation: '수영하다 → 수영 + 할 수 있어요.' },

  // === i4-future-tense ===
  { id: 'q025', lessonId: 'i4-future-tense', type: 'mcq', question: 'Future of 가다: "내일 서울에 ___ 거예요."', options: ['간', '가는', '갈', '갔을'], correctAnswer: '갈', explanation: '가 + ㄹ 거예요 = 갈 거예요 (vowel stem → ㄹ).' },
  { id: 'q026', lessonId: 'i4-future-tense', type: 'fill-blank', question: '"비가 ___ 거예요." (It\'s going to rain.)', correctAnswer: '올', explanation: '오다 → 올 거예요 (vowel stem + ㄹ).' },

  // === i5-honorific ===
  { id: 'q027', lessonId: 'i5-honorific', type: 'mcq', question: 'Honorific of "어머니가 요리해요"?', options: ['어머니가 요리하세요', '어머니가 요리해요', '제가 요리하세요', '어머니가 요리했어요'], correctAnswer: '어머니가 요리하세요', explanation: 'Add ~시 to honor the subject: 하 + 시 + 어요 = 하세요.' },

  // === i6-if-conditional ===
  { id: 'q028', lessonId: 'i6-if-conditional', type: 'fill-blank', question: '"시간이 있___ 같이 가요." (If you have time, let\'s go together.)', correctAnswer: '으면', explanation: '있다 stem ends in consonant → 있 + 으면.' },
  { id: 'q029', lessonId: 'i6-if-conditional', type: 'mcq', question: '"If it rains" = ?', options: ['비가 오면', '비가 오서', '비가 오고', '비가 오니까'], correctAnswer: '비가 오면', explanation: '~(으)면 expresses "if/when". 오 + 면 = 오면.' },

  // === i7-try-experience ===
  { id: 'q030', lessonId: 'i7-try-experience', type: 'mcq', question: '"I have been to Korea" = ?', options: ['한국에 가 본 적이 있어요', '한국에 갔어요', '한국에 가고 싶어요', '한국에 갈 거예요'], correctAnswer: '한국에 가 본 적이 있어요', explanation: '~아/어 본 적이 있다 expresses past experience.' },

  // === a1-passive ===
  { id: 'q031', lessonId: 'a1-passive', type: 'mcq', question: 'Passive of 닫다 (to close)?', options: ['닫히다', '닫기다', '닫리다', '닫이다'], correctAnswer: '닫히다', explanation: '닫다 → 닫히다 (passive with ~히).' },

  // === a2-causative ===
  { id: 'q032', lessonId: 'a2-causative', type: 'fill-blank', question: '"아이를 공부___ 했어요." (I made the child study.)', correctAnswer: '하게', explanation: 'Verb stem + 게 하다 = causative. 공부하 + 게 → 공부하게.' },

  // === a3-reported-speech ===
  { id: 'q033', lessonId: 'a3-reported-speech', type: 'mcq', question: '"My friend said they are busy" = ?', options: ['친구가 바쁘다고 했어요', '친구가 바쁘서 했어요', '친구가 바쁘면 했어요', '친구가 바쁘고 했어요'], correctAnswer: '친구가 바쁘다고 했어요', explanation: 'Reported speech for statements: ~다고 하다.' },

  // === a4-despite ===
  { id: 'q034', lessonId: 'a4-despite', type: 'fill-blank', question: '"비가 오___도 나갔어요." (Even though it was raining, I went out.)', correctAnswer: '는데', explanation: 'Verb + 는데도: present action + despite. 오 + 는데도.' },

  // === a5-formal-speech ===
  { id: 'q035', lessonId: 'a5-formal-speech', type: 'mcq', question: 'Formal form of "가다"?', options: ['갑니다', '가세요', '가요', '갔어요'], correctAnswer: '갑니다', explanation: 'Vowel stem + ㅂ니다: 가 + ㅂ니다 = 갑니다.' },
  { id: 'q036', lessonId: 'a5-formal-speech', type: 'fill-blank', question: 'Formal question: "질문이 있___?" (Do you have a question?)', correctAnswer: '습니까', explanation: 'Consonant stem + 습니까?: 있 + 습니까 = 있습니까.' },

  // === a6-grammar-transform ===
  { id: 'q037', lessonId: 'a6-grammar-transform', type: 'mcq', question: '"The movie I saw yesterday" — which modifier?', options: ['보는 영화', '본 영화', '볼 영화', '보던 영화'], correctAnswer: '본 영화', explanation: 'Past modifier for verbs: ~(으)ㄴ. 보 + ㄴ = 본.' },
  { id: 'q038', lessonId: 'a6-grammar-transform', type: 'fill-blank', question: '"지금 읽___ 책이 좋아요." (The book I\'m reading now is good.)', correctAnswer: '는', explanation: 'Present modifier for verbs: ~는. 읽 + 는 = 읽는.' },
];

export function getQuizzesByLesson(lessonId: string): QuizQuestion[] {
  return quizQuestions.filter((q) => q.lessonId === lessonId);
}

export function getAllLessonIdsWithQuizzes(): string[] {
  return [...new Set(quizQuestions.map((q) => q.lessonId))];
}
