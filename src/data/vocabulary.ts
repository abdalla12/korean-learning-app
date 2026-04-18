export interface VocabItem {
  id: string;
  korean: string;
  english: string;
  arabic: string;
  romanization: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  exampleKorean: string;
  exampleEnglish: string;
  exampleArabic: string;
}

export const vocabulary: VocabItem[] = [
  // Greetings
  { id: 'v1', korean: '안녕하세요', english: 'Hello', arabic: 'مرحبا', romanization: 'annyeonghaseyo', category: 'Greetings', level: 'beginner', exampleKorean: '안녕하세요, 만나서 반갑습니다.', exampleEnglish: 'Hello, nice to meet you.', exampleArabic: 'مرحباً، سعيد بلقائك.' },
  { id: 'v2', korean: '감사합니다', english: 'Thank you', arabic: 'شكراً', romanization: 'gamsahamnida', category: 'Greetings', level: 'beginner', exampleKorean: '도와주셔서 감사합니다.', exampleEnglish: 'Thank you for helping.', exampleArabic: 'شكراً على مساعدتك.' },
  { id: 'v3', korean: '죄송합니다', english: 'I am sorry', arabic: 'أنا آسف', romanization: 'joesonghamnida', category: 'Greetings', level: 'beginner', exampleKorean: '늦어서 죄송합니다.', exampleEnglish: 'Sorry for being late.', exampleArabic: 'آسف على التأخير.' },
  { id: 'v4', korean: '네', english: 'Yes', arabic: 'نعم', romanization: 'ne', category: 'Greetings', level: 'beginner', exampleKorean: '네, 알겠습니다.', exampleEnglish: 'Yes, I understand.', exampleArabic: 'نعم، أفهم.' },
  { id: 'v5', korean: '아니요', english: 'No', arabic: 'لا', romanization: 'aniyo', category: 'Greetings', level: 'beginner', exampleKorean: '아니요, 괜찮아요.', exampleEnglish: "No, it's okay.", exampleArabic: 'لا، لا بأس.' },
  { id: 'v6', korean: '안녕히 가세요', english: 'Goodbye (to one leaving)', arabic: 'مع السلامة', romanization: 'annyeonghi gaseyo', category: 'Greetings', level: 'beginner', exampleKorean: '그럼 안녕히 가세요.', exampleEnglish: 'Then goodbye.', exampleArabic: 'إذاً مع السلامة.' },

  // Food
  { id: 'v7', korean: '밥', english: 'Rice/Meal', arabic: 'أرز/وجبة', romanization: 'bap', category: 'Food', level: 'beginner', exampleKorean: '밥을 먹었어요.', exampleEnglish: 'I ate rice.', exampleArabic: 'أكلت الأرز.' },
  { id: 'v8', korean: '물', english: 'Water', arabic: 'ماء', romanization: 'mul', category: 'Food', level: 'beginner', exampleKorean: '물을 주세요.', exampleEnglish: 'Please give me water.', exampleArabic: 'أعطني ماءً من فضلك.' },
  { id: 'v9', korean: '커피', english: 'Coffee', arabic: 'قهوة', romanization: 'keopi', category: 'Food', level: 'beginner', exampleKorean: '커피 한 잔 주세요.', exampleEnglish: 'One coffee please.', exampleArabic: 'فنجان قهوة من فضلك.' },
  { id: 'v10', korean: '고기', english: 'Meat', arabic: 'لحم', romanization: 'gogi', category: 'Food', level: 'beginner', exampleKorean: '저는 고기를 좋아해요.', exampleEnglish: 'I like meat.', exampleArabic: 'أحب اللحم.' },
  { id: 'v11', korean: '과일', english: 'Fruit', arabic: 'فاكهة', romanization: 'gwail', category: 'Food', level: 'beginner', exampleKorean: '과일이 신선해요.', exampleEnglish: 'The fruit is fresh.', exampleArabic: 'الفاكهة طازجة.' },
  { id: 'v12', korean: '김치', english: 'Kimchi', arabic: 'كيمتشي', romanization: 'gimchi', category: 'Food', level: 'beginner', exampleKorean: '한국 사람들은 김치를 좋아해요.', exampleEnglish: 'Korean people like kimchi.', exampleArabic: 'الكوريون يحبون الكيمتشي.' },

  // Daily Life
  { id: 'v13', korean: '학교', english: 'School', arabic: 'مدرسة', romanization: 'hakgyo', category: 'Daily Life', level: 'beginner', exampleKorean: '학교에 가요.', exampleEnglish: 'I go to school.', exampleArabic: 'أذهب إلى المدرسة.' },
  { id: 'v14', korean: '집', english: 'House/Home', arabic: 'بيت/منزل', romanization: 'jip', category: 'Daily Life', level: 'beginner', exampleKorean: '집에 있어요.', exampleEnglish: 'I am at home.', exampleArabic: 'أنا في البيت.' },
  { id: 'v15', korean: '일', english: 'Work/Job', arabic: 'عمل', romanization: 'il', category: 'Daily Life', level: 'beginner', exampleKorean: '일이 끝났어요.', exampleEnglish: 'Work is finished.', exampleArabic: 'انتهى العمل.' },
  { id: 'v16', korean: '시간', english: 'Time/Hour', arabic: 'وقت/ساعة', romanization: 'sigan', category: 'Daily Life', level: 'beginner', exampleKorean: '시간이 없어요.', exampleEnglish: "I don't have time.", exampleArabic: 'ليس لدي وقت.' },
  { id: 'v17', korean: '사람', english: 'Person', arabic: 'شخص', romanization: 'saram', category: 'Daily Life', level: 'beginner', exampleKorean: '그 사람은 친절해요.', exampleEnglish: 'That person is kind.', exampleArabic: 'ذلك الشخص لطيف.' },

  // Verbs
  { id: 'v18', korean: '가다', english: 'To go', arabic: 'يذهب', romanization: 'gada', category: 'Verbs', level: 'beginner', exampleKorean: '어디에 가요?', exampleEnglish: 'Where are you going?', exampleArabic: 'إلى أين تذهب؟' },
  { id: 'v19', korean: '오다', english: 'To come', arabic: 'يأتي', romanization: 'oda', category: 'Verbs', level: 'beginner', exampleKorean: '여기로 오세요.', exampleEnglish: 'Please come here.', exampleArabic: 'تعال هنا من فضلك.' },
  { id: 'v20', korean: '먹다', english: 'To eat', arabic: 'يأكل', romanization: 'meokda', category: 'Verbs', level: 'beginner', exampleKorean: '뭘 먹을까요?', exampleEnglish: 'What shall we eat?', exampleArabic: 'ماذا نأكل؟' },
  { id: 'v21', korean: '마시다', english: 'To drink', arabic: 'يشرب', romanization: 'masida', category: 'Verbs', level: 'beginner', exampleKorean: '뭘 마실래요?', exampleEnglish: 'What will you drink?', exampleArabic: 'ماذا ستشرب؟' },
  { id: 'v22', korean: '하다', english: 'To do', arabic: 'يفعل', romanization: 'hada', category: 'Verbs', level: 'beginner', exampleKorean: '뭘 하고 있어요?', exampleEnglish: 'What are you doing?', exampleArabic: 'ماذا تفعل?' },
  { id: 'v23', korean: '보다', english: 'To see/watch', arabic: 'يرى/يشاهد', romanization: 'boda', category: 'Verbs', level: 'beginner', exampleKorean: '영화를 봤어요.', exampleEnglish: 'I watched a movie.', exampleArabic: 'شاهدت فيلماً.' },
  { id: 'v24', korean: '읽다', english: 'To read', arabic: 'يقرأ', romanization: 'ikda', category: 'Verbs', level: 'beginner', exampleKorean: '책을 읽어요.', exampleEnglish: 'I read a book.', exampleArabic: 'أقرأ كتاباً.' },
  { id: 'v25', korean: '쓰다', english: 'To write', arabic: 'يكتب', romanization: 'sseuda', category: 'Verbs', level: 'beginner', exampleKorean: '편지를 써요.', exampleEnglish: 'I write a letter.', exampleArabic: 'أكتب رسالة.' },
  { id: 'v26', korean: '듣다', english: 'To listen', arabic: 'يستمع', romanization: 'deutda', category: 'Verbs', level: 'beginner', exampleKorean: '음악을 들어요.', exampleEnglish: 'I listen to music.', exampleArabic: 'أستمع إلى الموسيقى.' },
  { id: 'v27', korean: '말하다', english: 'To speak', arabic: 'يتحدث', romanization: 'malhada', category: 'Verbs', level: 'beginner', exampleKorean: '한국어로 말해 주세요.', exampleEnglish: 'Please speak in Korean.', exampleArabic: 'تحدث بالكورية من فضلك.' },

  // Adjectives
  { id: 'v28', korean: '좋다', english: 'Good/Nice', arabic: 'جيد/لطيف', romanization: 'jota', category: 'Adjectives', level: 'beginner', exampleKorean: '날씨가 좋아요.', exampleEnglish: 'The weather is nice.', exampleArabic: 'الطقس جميل.' },
  { id: 'v29', korean: '나쁘다', english: 'Bad', arabic: 'سيء', romanization: 'nappeuda', category: 'Adjectives', level: 'beginner', exampleKorean: '기분이 나빠요.', exampleEnglish: 'I feel bad.', exampleArabic: 'أشعر بالسوء.' },
  { id: 'v30', korean: '크다', english: 'Big', arabic: 'كبير', romanization: 'keuda', category: 'Adjectives', level: 'beginner', exampleKorean: '이 방이 커요.', exampleEnglish: 'This room is big.', exampleArabic: 'هذه الغرفة كبيرة.' },
  { id: 'v31', korean: '작다', english: 'Small', arabic: 'صغير', romanization: 'jakda', category: 'Adjectives', level: 'beginner', exampleKorean: '이 가방이 작아요.', exampleEnglish: 'This bag is small.', exampleArabic: 'هذه الحقيبة صغيرة.' },
  { id: 'v32', korean: '비싸다', english: 'Expensive', arabic: 'غالي', romanization: 'bissada', category: 'Adjectives', level: 'beginner', exampleKorean: '이것은 비싸요.', exampleEnglish: 'This is expensive.', exampleArabic: 'هذا غالٍ.' },
  { id: 'v33', korean: '싸다', english: 'Cheap', arabic: 'رخيص', romanization: 'ssada', category: 'Adjectives', level: 'beginner', exampleKorean: '저 가게가 싸요.', exampleEnglish: 'That store is cheap.', exampleArabic: 'ذلك المتجر رخيص.' },

  // Places
  { id: 'v34', korean: '병원', english: 'Hospital', arabic: 'مستشفى', romanization: 'byeongwon', category: 'Places', level: 'beginner', exampleKorean: '병원에 가야 해요.', exampleEnglish: 'I need to go to the hospital.', exampleArabic: 'يجب أن أذهب إلى المستشفى.' },
  { id: 'v35', korean: '은행', english: 'Bank', arabic: 'بنك', romanization: 'eunhaeng', category: 'Places', level: 'beginner', exampleKorean: '은행이 어디에 있어요?', exampleEnglish: 'Where is the bank?', exampleArabic: 'أين البنك؟' },
  { id: 'v36', korean: '마트', english: 'Mart/Supermarket', arabic: 'سوبرماركت', romanization: 'mateu', category: 'Places', level: 'beginner', exampleKorean: '마트에서 쇼핑했어요.', exampleEnglish: 'I shopped at the mart.', exampleArabic: 'تسوقت في السوبرماركت.' },
  { id: 'v37', korean: '식당', english: 'Restaurant', arabic: 'مطعم', romanization: 'sikdang', category: 'Places', level: 'beginner', exampleKorean: '한국 식당에서 먹었어요.', exampleEnglish: 'I ate at a Korean restaurant.', exampleArabic: 'أكلت في مطعم كوري.' },

  // Travel
  { id: 'v38', korean: '비행기', english: 'Airplane', arabic: 'طائرة', romanization: 'bihaenggi', category: 'Travel', level: 'intermediate', exampleKorean: '비행기 표를 예약했어요.', exampleEnglish: 'I booked a plane ticket.', exampleArabic: 'حجزت تذكرة طيران.' },
  { id: 'v39', korean: '호텔', english: 'Hotel', arabic: 'فندق', romanization: 'hotel', category: 'Travel', level: 'intermediate', exampleKorean: '호텔에서 쉬었어요.', exampleEnglish: 'I rested at the hotel.', exampleArabic: 'استرحت في الفندق.' },
  { id: 'v40', korean: '여행', english: 'Travel', arabic: 'سفر', romanization: 'yeohaeng', category: 'Travel', level: 'intermediate', exampleKorean: '여행을 좋아해요.', exampleEnglish: 'I like traveling.', exampleArabic: 'أحب السفر.' },

  // KIIP
  { id: 'v41', korean: '외국인등록증', english: 'Alien Registration Card', arabic: 'بطاقة تسجيل الأجانب', romanization: 'oegugin deungnokjeung', category: 'KIIP', level: 'intermediate', exampleKorean: '외국인등록증을 만들었어요.', exampleEnglish: 'I made an alien registration card.', exampleArabic: 'أصدرت بطاقة تسجيل الأجانب.' },
  { id: 'v42', korean: '비자', english: 'Visa', arabic: 'تأشيرة', romanization: 'bija', category: 'KIIP', level: 'intermediate', exampleKorean: '비자를 연장했어요.', exampleEnglish: 'I extended my visa.', exampleArabic: 'جددت تأشيرتي.' },
  { id: 'v43', korean: '귀화', english: 'Naturalization', arabic: 'التجنس', romanization: 'gwihwa', category: 'KIIP', level: 'advanced', exampleKorean: '귀화 신청을 했어요.', exampleEnglish: 'I applied for naturalization.', exampleArabic: 'تقدمت بطلب التجنس.' },
  { id: 'v44', korean: '체류', english: 'Residence/Stay', arabic: 'إقامة', romanization: 'cheryu', category: 'KIIP', level: 'intermediate', exampleKorean: '체류 기간이 끝났어요.', exampleEnglish: 'The stay period ended.', exampleArabic: 'انتهت فترة الإقامة.' },

  // Emotions
  { id: 'v45', korean: '기쁘다', english: 'Happy/Glad', arabic: 'سعيد/فرح', romanization: 'gippeuda', category: 'Emotions', level: 'beginner', exampleKorean: '만나서 기뻐요.', exampleEnglish: 'Glad to meet you.', exampleArabic: 'سعيد بلقائك.' },
  { id: 'v46', korean: '슬프다', english: 'Sad', arabic: 'حزين', romanization: 'seulpeuda', category: 'Emotions', level: 'beginner', exampleKorean: '영화가 슬펐어요.', exampleEnglish: 'The movie was sad.', exampleArabic: 'كان الفيلم حزيناً.' },
  { id: 'v47', korean: '화나다', english: 'Angry', arabic: 'غاضب', romanization: 'hwanada', category: 'Emotions', level: 'intermediate', exampleKorean: '왜 화났어요?', exampleEnglish: 'Why are you angry?', exampleArabic: 'لماذا أنت غاضب؟' },
  { id: 'v48', korean: '피곤하다', english: 'Tired', arabic: 'متعب', romanization: 'pigonhada', category: 'Emotions', level: 'beginner', exampleKorean: '오늘 너무 피곤해요.', exampleEnglish: "I'm so tired today.", exampleArabic: 'أنا متعب جداً اليوم.' },

  // Family
  { id: 'v49', korean: '가족', english: 'Family', arabic: 'عائلة', romanization: 'gajok', category: 'Family', level: 'beginner', exampleKorean: '가족이 보고 싶어요.', exampleEnglish: 'I miss my family.', exampleArabic: 'أشتاق لعائلتي.' },
  { id: 'v50', korean: '어머니', english: 'Mother', arabic: 'أم', romanization: 'eomeoni', category: 'Family', level: 'beginner', exampleKorean: '어머니가 요리하세요.', exampleEnglish: 'Mother is cooking.', exampleArabic: 'الأم تطبخ.' },
  { id: 'v51', korean: '아버지', english: 'Father', arabic: 'أب', romanization: 'abeoji', category: 'Family', level: 'beginner', exampleKorean: '아버지가 일하세요.', exampleEnglish: 'Father is working.', exampleArabic: 'الأب يعمل.' },
  { id: 'v52', korean: '형제', english: 'Siblings', arabic: 'أخوة', romanization: 'hyeongje', category: 'Family', level: 'beginner', exampleKorean: '형제가 몇 명이에요?', exampleEnglish: 'How many siblings do you have?', exampleArabic: 'كم عدد إخوتك؟' },

  // Numbers & Time
  { id: 'v53', korean: '하나', english: 'One', arabic: 'واحد', romanization: 'hana', category: 'Numbers', level: 'beginner', exampleKorean: '하나, 둘, 셋.', exampleEnglish: 'One, two, three.', exampleArabic: 'واحد، اثنان، ثلاثة.' },
  { id: 'v54', korean: '오늘', english: 'Today', arabic: 'اليوم', romanization: 'oneul', category: 'Numbers', level: 'beginner', exampleKorean: '오늘 뭘 할 거예요?', exampleEnglish: 'What will you do today?', exampleArabic: 'ماذا ستفعل اليوم؟' },
  { id: 'v55', korean: '내일', english: 'Tomorrow', arabic: 'غداً', romanization: 'naeil', category: 'Numbers', level: 'beginner', exampleKorean: '내일 만나요.', exampleEnglish: "See you tomorrow.", exampleArabic: 'نلتقي غداً.' },
  { id: 'v56', korean: '어제', english: 'Yesterday', arabic: 'أمس', romanization: 'eoje', category: 'Numbers', level: 'beginner', exampleKorean: '어제 뭘 했어요?', exampleEnglish: 'What did you do yesterday?', exampleArabic: 'ماذا فعلت بالأمس؟' },

  // Weather
  { id: 'v57', korean: '날씨', english: 'Weather', arabic: 'طقس', romanization: 'nalssi', category: 'Weather', level: 'beginner', exampleKorean: '오늘 날씨가 좋아요.', exampleEnglish: "Today's weather is nice.", exampleArabic: 'الطقس جميل اليوم.' },
  { id: 'v58', korean: '비', english: 'Rain', arabic: 'مطر', romanization: 'bi', category: 'Weather', level: 'beginner', exampleKorean: '비가 와요.', exampleEnglish: "It's raining.", exampleArabic: 'إنها تمطر.' },
  { id: 'v59', korean: '눈', english: 'Snow', arabic: 'ثلج', romanization: 'nun', category: 'Weather', level: 'beginner', exampleKorean: '눈이 와요.', exampleEnglish: "It's snowing.", exampleArabic: 'إنها تثلج.' },
  { id: 'v60', korean: '덥다', english: 'Hot', arabic: 'حار', romanization: 'deopda', category: 'Weather', level: 'beginner', exampleKorean: '오늘 너무 더워요.', exampleEnglish: "It's so hot today.", exampleArabic: 'الجو حار جداً اليوم.' },

  // Work
  { id: 'v61', korean: '회사', english: 'Company', arabic: 'شركة', romanization: 'hoesa', category: 'Work', level: 'intermediate', exampleKorean: '회사에서 일해요.', exampleEnglish: 'I work at a company.', exampleArabic: 'أعمل في شركة.' },
  { id: 'v62', korean: '회의', english: 'Meeting', arabic: 'اجتماع', romanization: 'hoeui', category: 'Work', level: 'intermediate', exampleKorean: '오후에 회의가 있어요.', exampleEnglish: 'There is a meeting in the afternoon.', exampleArabic: 'هناك اجتماع بعد الظهر.' },
  { id: 'v63', korean: '월급', english: 'Salary', arabic: 'راتب', romanization: 'wolgeup', category: 'Work', level: 'intermediate', exampleKorean: '월급을 받았어요.', exampleEnglish: 'I received my salary.', exampleArabic: 'استلمت راتبي.' },
  { id: 'v64', korean: '면접', english: 'Interview', arabic: 'مقابلة', romanization: 'myeonjeop', category: 'Work', level: 'intermediate', exampleKorean: '내일 면접이 있어요.', exampleEnglish: 'I have an interview tomorrow.', exampleArabic: 'لدي مقابلة غداً.' },

  // Society
  { id: 'v65', korean: '법', english: 'Law', arabic: 'قانون', romanization: 'beop', category: 'Society', level: 'advanced', exampleKorean: '법을 지켜야 해요.', exampleEnglish: 'You must follow the law.', exampleArabic: 'يجب اتباع القانون.' },
  { id: 'v66', korean: '세금', english: 'Tax', arabic: 'ضريبة', romanization: 'segeum', category: 'Society', level: 'advanced', exampleKorean: '세금을 내야 해요.', exampleEnglish: 'You have to pay tax.', exampleArabic: 'يجب دفع الضريبة.' },
  { id: 'v67', korean: '선거', english: 'Election', arabic: 'انتخابات', romanization: 'seongeo', category: 'Society', level: 'advanced', exampleKorean: '투표하러 가요.', exampleEnglish: "I'm going to vote.", exampleArabic: 'سأذهب للتصويت.' },
  { id: 'v68', korean: '문화', english: 'Culture', arabic: 'ثقافة', romanization: 'munhwa', category: 'Society', level: 'intermediate', exampleKorean: '한국 문화가 재미있어요.', exampleEnglish: 'Korean culture is interesting.', exampleArabic: 'الثقافة الكورية ممتعة.' },

  // Shopping
  { id: 'v69', korean: '얼마예요', english: 'How much is it?', arabic: 'كم سعره؟', romanization: 'eolmayeyo', category: 'Shopping', level: 'beginner', exampleKorean: '이것은 얼마예요?', exampleEnglish: 'How much is this?', exampleArabic: 'كم سعر هذا؟' },
  { id: 'v70', korean: '할인', english: 'Discount', arabic: 'خصم', romanization: 'halin', category: 'Shopping', level: 'intermediate', exampleKorean: '할인해 주세요.', exampleEnglish: 'Please give a discount.', exampleArabic: 'خصم من فضلك.' },

  // Body
  { id: 'v71', korean: '머리', english: 'Head/Hair', arabic: 'رأس/شعر', romanization: 'meori', category: 'Body', level: 'beginner', exampleKorean: '머리가 아파요.', exampleEnglish: 'I have a headache.', exampleArabic: 'رأسي يؤلمني.' },
  { id: 'v72', korean: '배', english: 'Stomach', arabic: 'بطن', romanization: 'bae', category: 'Body', level: 'beginner', exampleKorean: '배가 고파요.', exampleEnglish: "I'm hungry.", exampleArabic: 'أنا جائع.' },

  // Study
  { id: 'v73', korean: '공부', english: 'Study', arabic: 'دراسة', romanization: 'gongbu', category: 'Study', level: 'beginner', exampleKorean: '한국어를 공부해요.', exampleEnglish: 'I study Korean.', exampleArabic: 'أدرس الكورية.' },
  { id: 'v74', korean: '시험', english: 'Exam', arabic: 'امتحان', romanization: 'siheom', category: 'Study', level: 'intermediate', exampleKorean: '내일 시험이 있어요.', exampleEnglish: 'I have an exam tomorrow.', exampleArabic: 'لدي امتحان غداً.' },
  { id: 'v75', korean: '선생님', english: 'Teacher', arabic: 'معلم', romanization: 'seonsaengnim', category: 'Study', level: 'beginner', exampleKorean: '선생님이 좋아요.', exampleEnglish: 'The teacher is kind.', exampleArabic: 'المعلم لطيف.' },

  // More verbs
  { id: 'v76', korean: '사다', english: 'To buy', arabic: 'يشتري', romanization: 'sada', category: 'Verbs', level: 'beginner', exampleKorean: '옷을 샀어요.', exampleEnglish: 'I bought clothes.', exampleArabic: 'اشتريت ملابس.' },
  { id: 'v77', korean: '만나다', english: 'To meet', arabic: 'يقابل', romanization: 'mannada', category: 'Verbs', level: 'beginner', exampleKorean: '친구를 만났어요.', exampleEnglish: 'I met a friend.', exampleArabic: 'قابلت صديقاً.' },
  { id: 'v78', korean: '기다리다', english: 'To wait', arabic: 'ينتظر', romanization: 'gidarida', category: 'Verbs', level: 'intermediate', exampleKorean: '잠깐 기다려 주세요.', exampleEnglish: 'Please wait a moment.', exampleArabic: 'انتظر لحظة من فضلك.' },
  { id: 'v79', korean: '알다', english: 'To know', arabic: 'يعرف', romanization: 'alda', category: 'Verbs', level: 'beginner', exampleKorean: '저도 알아요.', exampleEnglish: 'I know too.', exampleArabic: 'أنا أعرف أيضاً.' },
  { id: 'v80', korean: '모르다', english: 'To not know', arabic: 'لا يعرف', romanization: 'moreuda', category: 'Verbs', level: 'beginner', exampleKorean: '잘 모르겠어요.', exampleEnglish: "I don't really know.", exampleArabic: 'لا أعرف حقاً.' },

  // Transportation
  { id: 'v81', korean: '버스', english: 'Bus', arabic: 'حافلة', romanization: 'beoseu', category: 'Travel', level: 'beginner', exampleKorean: '버스를 탔어요.', exampleEnglish: 'I took the bus.', exampleArabic: 'ركبت الحافلة.' },
  { id: 'v82', korean: '지하철', english: 'Subway', arabic: 'مترو الأنفاق', romanization: 'jihacheol', category: 'Travel', level: 'beginner', exampleKorean: '지하철이 빨라요.', exampleEnglish: 'The subway is fast.', exampleArabic: 'المترو سريع.' },
  { id: 'v83', korean: '택시', english: 'Taxi', arabic: 'سيارة أجرة', romanization: 'taeksi', category: 'Travel', level: 'beginner', exampleKorean: '택시를 잡아요.', exampleEnglish: "I'll catch a taxi.", exampleArabic: 'سآخذ سيارة أجرة.' },

  // More useful words
  { id: 'v84', korean: '전화', english: 'Phone call', arabic: 'مكالمة هاتفية', romanization: 'jeonhwa', category: 'Daily Life', level: 'beginner', exampleKorean: '전화해 주세요.', exampleEnglish: 'Please call me.', exampleArabic: 'اتصل بي من فضلك.' },
  { id: 'v85', korean: '약', english: 'Medicine', arabic: 'دواء', romanization: 'yak', category: 'Daily Life', level: 'beginner', exampleKorean: '약을 먹었어요.', exampleEnglish: 'I took medicine.', exampleArabic: 'أخذت الدواء.' },
  { id: 'v86', korean: '돈', english: 'Money', arabic: 'نقود', romanization: 'don', category: 'Daily Life', level: 'beginner', exampleKorean: '돈이 없어요.', exampleEnglish: "I don't have money.", exampleArabic: 'ليس لدي نقود.' },
  { id: 'v87', korean: '건강', english: 'Health', arabic: 'صحة', romanization: 'geongang', category: 'Daily Life', level: 'intermediate', exampleKorean: '건강이 중요해요.', exampleEnglish: 'Health is important.', exampleArabic: 'الصحة مهمة.' },
  { id: 'v88', korean: '운동', english: 'Exercise', arabic: 'رياضة', romanization: 'undong', category: 'Daily Life', level: 'beginner', exampleKorean: '매일 운동해요.', exampleEnglish: 'I exercise every day.', exampleArabic: 'أمارس الرياضة يومياً.' },

  // Advanced
  { id: 'v89', korean: '경제', english: 'Economy', arabic: 'اقتصاد', romanization: 'gyeongje', category: 'Society', level: 'advanced', exampleKorean: '경제가 어려워요.', exampleEnglish: 'The economy is difficult.', exampleArabic: 'الاقتصاد صعب.' },
  { id: 'v90', korean: '환경', english: 'Environment', arabic: 'بيئة', romanization: 'hwangyeong', category: 'Society', level: 'advanced', exampleKorean: '환경을 보호해야 해요.', exampleEnglish: 'We should protect the environment.', exampleArabic: 'يجب حماية البيئة.' },
  { id: 'v91', korean: '결혼', english: 'Marriage', arabic: 'زواج', romanization: 'gyeolhon', category: 'Society', level: 'intermediate', exampleKorean: '결혼했어요.', exampleEnglish: 'I got married.', exampleArabic: 'تزوجت.' },
  { id: 'v92', korean: '교육', english: 'Education', arabic: 'تعليم', romanization: 'gyoyuk', category: 'Society', level: 'intermediate', exampleKorean: '교육이 중요해요.', exampleEnglish: 'Education is important.', exampleArabic: 'التعليم مهم.' },

  // More food
  { id: 'v93', korean: '빵', english: 'Bread', arabic: 'خبز', romanization: 'ppang', category: 'Food', level: 'beginner', exampleKorean: '아침에 빵을 먹어요.', exampleEnglish: 'I eat bread for breakfast.', exampleArabic: 'آكل الخبز في الصباح.' },
  { id: 'v94', korean: '우유', english: 'Milk', arabic: 'حليب', romanization: 'uyu', category: 'Food', level: 'beginner', exampleKorean: '우유를 마셔요.', exampleEnglish: 'I drink milk.', exampleArabic: 'أشرب الحليب.' },
  { id: 'v95', korean: '라면', english: 'Ramen', arabic: 'رامن', romanization: 'ramyeon', category: 'Food', level: 'beginner', exampleKorean: '라면을 좋아해요.', exampleEnglish: 'I like ramen.', exampleArabic: 'أحب الرامن.' },

  // More adj
  { id: 'v96', korean: '예쁘다', english: 'Pretty', arabic: 'جميل', romanization: 'yeppeuda', category: 'Adjectives', level: 'beginner', exampleKorean: '꽃이 예뻐요.', exampleEnglish: 'The flower is pretty.', exampleArabic: 'الزهرة جميلة.' },
  { id: 'v97', korean: '재미있다', english: 'Fun/Interesting', arabic: 'ممتع/مثير', romanization: 'jaemiitda', category: 'Adjectives', level: 'beginner', exampleKorean: '이 영화가 재미있어요.', exampleEnglish: 'This movie is fun.', exampleArabic: 'هذا الفيلم ممتع.' },
  { id: 'v98', korean: '어렵다', english: 'Difficult', arabic: 'صعب', romanization: 'eoryeopda', category: 'Adjectives', level: 'intermediate', exampleKorean: '한국어가 어려워요.', exampleEnglish: 'Korean is difficult.', exampleArabic: 'الكورية صعبة.' },
  { id: 'v99', korean: '쉽다', english: 'Easy', arabic: 'سهل', romanization: 'swipda', category: 'Adjectives', level: 'intermediate', exampleKorean: '이건 쉬워요.', exampleEnglish: 'This is easy.', exampleArabic: 'هذا سهل.' },
  { id: 'v100', korean: '행복하다', english: 'Happy', arabic: 'سعيد', romanization: 'haengbokhada', category: 'Emotions', level: 'intermediate', exampleKorean: '저는 행복해요.', exampleEnglish: 'I am happy.', exampleArabic: 'أنا سعيد.' },
];

export function getCategories(): string[] {
  return [...new Set(vocabulary.map((v) => v.category))];
}
