// AI Grammar Explainer — Mock implementation (pluggable with OpenAI later)

import { GrammarLesson } from '@/data/grammar';

export interface AIExplanation {
  simple: string;
  analogy: string;
  memoryTip: string;
  commonMistakes: string;
}

const explanations: Record<string, AIExplanation> = {
  'b1-particles': {
    simple:
      'Think of 은/는 as "Speaking of..." — it sets the topic. 이/가 is like pointing and saying "THIS one does it!" When someone asks "Who ate the cake?", the answer uses 이/가 because you\'re identifying WHO.',
    analogy:
      'Imagine a spotlight on a stage. 은/는 is the general stage lighting (topic). 이/가 is a spotlight pointing at a specific actor (subject).',
    memoryTip:
      '은/는 = "Now about this..." (topic setter). 이/가 = "THIS is the one!" (identifier). Consonant? Add ㅇ: 은, 이. Vowel? Short: 는, 가.',
    commonMistakes:
      'Don\'t overthink it! Even Koreans mix these up. The most common mistake is using 이/가 when you\'re contrasting — use 은/는 for contrast: "나는 갔지만..." (I went, but...).',
  },
  'b2-object-particle': {
    simple:
      'If the SUBJECT does something, the OBJECT is what it\'s done TO. "I eat RICE" — rice is the object, so 밥을 먹어요. Simple rule: what comes before the verb and receives the action gets 을/를.',
    analogy:
      'Think of it like a tennis game. The subject (player) hits the ball (object 을/를) with the racket (verb). The ball always gets the 을/를 tag.',
    memoryTip:
      'Consonant ending → 을 (round shape like ㅇ under the consonant). Vowel ending → 를 (smooth, like a vowel flow).',
    commonMistakes:
      'In casual speech, Koreans often drop 을/를 entirely: "밥 먹어" instead of "밥을 먹어". Both are correct!',
  },
  'b3-present-tense': {
    simple:
      'Just two rules! Look at the LAST vowel of the stem: If it\'s ㅏ or ㅗ (bright vowels), add 아요. Everything else, add 어요. And 하다? Always becomes 해요. That\'s it!',
    analogy:
      'Think of vowel harmony like music. "Bright" vowels (ㅏ, ㅗ) sing with 아, "dark" vowels sing with 어. They like to match their energy!',
    memoryTip:
      'ㅏ/ㅗ → 아요 (A goes with A). Others → 어요. 하다 → 해요. Memorize these 3 rules and you can conjugate ANY verb!',
    commonMistakes:
      'Watch out for contractions! 오 + 아요 = 와요 (not 오아요). 배우 + 어요 = 배워요. These contract naturally.',
  },
  'b4-past-tense': {
    simple:
      'Past tense is just present tense with ㅆ! If you know present tense (아요/어요), just add ㅆ: 았어요/었어요. That\'s literally the only difference.',
    analogy:
      'Think of ㅆ as a time stamp — it stamps "past" onto any verb. Present 가요 + stamp = 갔어요.',
    memoryTip:
      'Present tense → add ㅆ = past tense. 먹어요(eat) → 먹었어요(ate). 가요(go) → 갔어요(went). Super predictable!',
    commonMistakes:
      'Don\'t forget contractions: 보+았어요 = 봤어요 (not 보았어요 in speech). 하+았어요 = 했어요.',
  },
};

// Generate a fallback explanation for lessons without custom ones
function generateFallback(lesson: GrammarLesson): AIExplanation {
  return {
    simple: `${lesson.explanation} The key pattern is: ${lesson.structure}. Focus on the examples and try making your own sentences!`,
    analogy: `Think of ${lesson.title} as building blocks. Each piece (${lesson.structure}) connects to form meaningful Korean sentences. Practice with the examples to internalize the pattern.`,
    memoryTip: `Remember the structure: ${lesson.structure}. Try writing 5 sentences using this pattern every day. Repetition is the mother of mastery!`,
    commonMistakes: `The most common mistake with ${lesson.title} is trying to translate directly from English. Korean word order is different — practice thinking in Korean patterns instead!`,
  };
}

export function getAIExplanation(lesson: GrammarLesson): AIExplanation {
  return explanations[lesson.id] || generateFallback(lesson);
}

export function formatExplanation(explanation: AIExplanation): string {
  return `💡 Simple Explanation:\n${explanation.simple}\n\n🎭 Analogy:\n${explanation.analogy}\n\n🧠 Memory Tip:\n${explanation.memoryTip}\n\n⚠️ Common Mistakes:\n${explanation.commonMistakes}`;
}
