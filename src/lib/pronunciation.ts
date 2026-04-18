// Pronunciation helper using Web Speech Synthesis API

export function speakKorean(text: string, rate: number = 0.9): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ko-KR';
  utterance.rate = rate;
  utterance.pitch = 1;
  utterance.volume = 1;

  // Try to find a Korean voice
  const voices = window.speechSynthesis.getVoices();
  const koreanVoice = voices.find(
    (v) => v.lang === 'ko-KR' || v.lang.startsWith('ko')
  );
  if (koreanVoice) {
    utterance.voice = koreanVoice;
  }

  window.speechSynthesis.speak(utterance);
}

export function speakKoreanSlow(text: string): void {
  speakKorean(text, 0.6);
}

export function stopSpeaking(): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
}

export function isSpeechSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return 'speechSynthesis' in window;
}
