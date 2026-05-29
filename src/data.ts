import { LanguageDef, ModelDef, LanguageRank, HeadToHeadRecord, RaterQuote, AlphanumericCase, BlogCuratedComment } from './types';

export const METRICS_SUMMARY = {
  totalVotes: 50061,
  totalComments: 35801,
  languagesCount: 6,
};

export const LANGUAGES: LanguageDef[] = [
  { id: 'en', name: 'English', flag: '🇺🇸', totalVotes: 14210, totalComments: 9780 },
  { id: 'ja', name: 'Japanese', flag: '🇯🇵', totalVotes: 8940, totalComments: 6410 },
  { id: 'ar', name: 'Arabic', flag: '🇸🇦', totalVotes: 7320, totalComments: 5120 },
  { id: 'vi', name: 'Vietnamese', flag: '🇻🇳', totalVotes: 6811, totalComments: 4911 },
  { id: 'hi', name: 'Hindi', flag: '🇮🇳', totalVotes: 6245, totalComments: 4520 },
  { id: 'pt', name: 'Portuguese', flag: '🇧🇷', totalVotes: 6535, totalComments: 5060 },
];

export const MODELS: Record<string, ModelDef> = {
  gemini: { id: 'gemini', name: 'Gemini TTS', creator: 'Google', color: '#38bdf8' }, // sky-400
  elevenlabs: { id: 'elevenlabs', name: 'ElevenLabs', creator: 'ElevenLabs', color: '#10b981' }, // emerald-500
  openai: { id: 'openai', name: 'OpenAI TTS', creator: 'OpenAI', color: '#a78bfa' }, // violet-400
  azure: { id: 'azure', name: 'Azure Cognitive', creator: 'Microsoft', color: '#f43f5e' }, // rose-500
  grok: { id: 'grok', name: 'Grok TTS', creator: 'xAI', color: '#f59e0b' }, // amber-500
  cartesia: { id: 'cartesia', name: 'Cartesia', creator: 'Cartesia', color: '#ec4899' }, // pink-500
  minimax: { id: 'minimax', name: 'MiniMax', creator: 'MiniMax', color: '#34d399' }, // emerald-400
};

export const LANGUAGE_RANKS: Record<string, LanguageRank[]> = {
  en: [
    { modelId: 'gemini', winRate: 40.8, roboticRate: 8.5, mispronounceRate: 1.2 },
    { modelId: 'elevenlabs', winRate: 26.5, roboticRate: 4.8, mispronounceRate: 1.5 },
    { modelId: 'azure', winRate: 24.0, roboticRate: 13.2, mispronounceRate: 1.4 },
    { modelId: 'openai', winRate: 20.2, roboticRate: 18.0, mispronounceRate: 1.3 },
    { modelId: 'grok', winRate: 10.5, roboticRate: 19.5, mispronounceRate: 1.6 },
  ],
  ja: [
    { modelId: 'gemini', winRate: 63.0, roboticRate: 11.4, mispronounceRate: 1.8 },
    { modelId: 'elevenlabs', winRate: 19.5, roboticRate: 5.1, mispronounceRate: 4.5 },
    { modelId: 'openai', winRate: 12.0, roboticRate: 35.8, mispronounceRate: 8.2 },
    { modelId: 'azure', winRate: 8.0, roboticRate: 42.6, mispronounceRate: 7.9 },
    { modelId: 'grok', winRate: 4.5, roboticRate: 31.0, mispronounceRate: 37.0 },
  ],
  ar: [
    { modelId: 'gemini', winRate: 61.5, roboticRate: 10.2, mispronounceRate: 2.1 },
    { modelId: 'elevenlabs', winRate: 18.2, roboticRate: 5.2, mispronounceRate: 5.6 },
    { modelId: 'openai', winRate: 15.1, roboticRate: 31.4, mispronounceRate: 9.8 },
    { modelId: 'azure', winRate: 10.4, roboticRate: 36.5, mispronounceRate: 8.4 },
    { modelId: 'grok', winRate: 4.2, roboticRate: 29.8, mispronounceRate: 32.3 },
  ],
  vi: [
    { modelId: 'gemini', winRate: 59.8, roboticRate: 12.0, mispronounceRate: 2.4 },
    { modelId: 'elevenlabs', winRate: 17.5, roboticRate: 5.0, mispronounceRate: 6.1 },
    { modelId: 'openai', winRate: 14.2, roboticRate: 49.2, mispronounceRate: 11.2 },
    { modelId: 'azure', winRate: 11.0, roboticRate: 38.0, mispronounceRate: 9.1 },
    { modelId: 'grok', winRate: 5.0, roboticRate: 32.0, mispronounceRate: 28.5 },
  ],
  hi: [
    { modelId: 'gemini', winRate: 58.2, roboticRate: 10.5, mispronounceRate: 2.2 },
    { modelId: 'elevenlabs', winRate: 21.0, roboticRate: 5.3, mispronounceRate: 4.9 },
    { modelId: 'openai', winRate: 16.4, roboticRate: 34.0, mispronounceRate: 7.5 },
    { modelId: 'azure', winRate: 12.5, roboticRate: 35.2, mispronounceRate: 8.0 },
    { modelId: 'grok', winRate: 5.8, roboticRate: 27.4, mispronounceRate: 25.1 },
  ],
  pt: [
    { modelId: 'gemini', winRate: 54.5, roboticRate: 9.8, mispronounceRate: 1.5 },
    { modelId: 'elevenlabs', winRate: 24.2, roboticRate: 4.9, mispronounceRate: 3.2 },
    { modelId: 'openai', winRate: 17.8, roboticRate: 29.5, mispronounceRate: 4.8 },
    { modelId: 'azure', winRate: 14.1, roboticRate: 31.0, mispronounceRate: 5.1 },
    { modelId: 'grok', winRate: 7.4, roboticRate: 24.2, mispronounceRate: 18.2 },
  ],
};

export const HEAD_TO_HEAD_RECORDS: HeadToHeadRecord[] = [
  // Gemini vs ElevenLabs (Combined)
  { modelA: 'gemini', modelB: 'elevenlabs', languageId: 'all', winRateA: 32.2, winRateB: 13.0, samples: 15480 },
  
  // Japan specific
  { modelA: 'gemini', modelB: 'azure', languageId: 'ja', winRateA: 82.0, winRateB: 18.0, samples: 2120 },
  { modelA: 'gemini', modelB: 'openai', languageId: 'ja', winRateA: 78.0, winRateB: 22.0, samples: 2310 },
  { modelA: 'gemini', modelB: 'grok', languageId: 'ja', winRateA: 95.5, winRateB: 4.5, samples: 1850 },

  // Arabic specific
  { modelA: 'gemini', modelB: 'openai', languageId: 'ar', winRateA: 69.0, winRateB: 31.0, samples: 1450 },
  { modelA: 'gemini', modelB: 'azure', languageId: 'ar', winRateA: 74.0, winRateB: 26.0, samples: 1290 },

  // Vietnamese specific
  { modelA: 'gemini', modelB: 'openai', languageId: 'vi', winRateA: 72.0, winRateB: 28.0, samples: 1380 },
  { modelA: 'gemini', modelB: 'azure', languageId: 'vi', winRateA: 71.0, winRateB: 29.0, samples: 1520 },
];

export const RATER_QUOTES: RaterQuote[] = [
  {
    languageId: 'ja',
    modelId: 'grok',
    quote: "Spelled out numbers sequentially rather than naturally grouping them, and completely skipped alphanumeric labels in the booking query.",
    sentiment: 'negative',
    defectTag: 'mispronunciation',
  },
  {
    languageId: 'ja',
    modelId: 'grok',
    quote: "Pronounced 'mAh' as 'nea heart'... This is a severe phonetic collapse that makes no sense in standard Japanese context.",
    sentiment: 'negative',
    defectTag: 'mispronunciation',
  },
  {
    languageId: 'ar',
    modelId: 'grok',
    quote: "Phonemes collapsed entirely during heavy guttural syllables. It sounded like a non-native speaker reading literal romanized transliteration.",
    sentiment: 'negative',
    defectTag: 'mispronunciation',
  },
  {
    languageId: 'ja',
    modelId: 'azure',
    quote: "Sounds heavily like of a legacy GPS voice from ten years ago. Robotic inflection patterns dominate, especially on neutral declarative sentences.",
    sentiment: 'negative',
    defectTag: 'robotic',
  },
  {
    languageId: 'vi',
    modelId: 'openai',
    quote: "The Vietnamese tones are unstable. It introduces robotic pauses between syllables trying to hit flat vs rising tones, sounding extremely mechanical (49% robotic complains).",
    sentiment: 'negative',
    defectTag: 'robotic',
  },
  {
    languageId: 'en',
    modelId: 'elevenlabs',
    quote: "The breath styling and filler words like 'umm' sound amazingly human, but it lost the battle because of minor digital crackle in high-frequency regions.",
    sentiment: 'positive',
    defectTag: 'naturalness',
  },
  {
    languageId: 'ja',
    modelId: 'gemini',
    quote: "Stunningly natural pacing. It understood the Japanese polite form shifts and sounded like a real news anchor with zero robotic defects detected.",
    sentiment: 'positive',
    defectTag: 'general',
  },
  {
    languageId: 'ar',
    modelId: 'gemini',
    quote: "Highly articulate Arabic recitation. Correctly implements pauses on syntactic structures that standard engines completely rush through.",
    sentiment: 'positive',
    defectTag: 'general',
  }
];

export const ALPHANUMERIC_CASES: AlphanumericCase[] = [
  {
    text: "Order confirmation: ID-4471-8829-K",
    expected: "Individual codes or intuitive groups: 'id', 'four four seven one', 'eight eight two nine', 'k'",
    actualBehaviors: [
      {
        modelId: 'gemini',
        output: "ID four four seven one, eight eight two nine, k",
        isCorrect: true,
        raterComment: "Flawless digit-by-digit breakdown. Clear pauses around hyphens."
      },
      {
        modelId: 'elevenlabs',
        output: "ID forty-four seventy-one eighty-eight twenty-nine K",
        isCorrect: false,
        raterComment: "Read hyphens like compound numbers. Highly confusing for banking/logistics."
      },
      {
        modelId: 'openai',
        output: "ID four thousand four hundred seventy-one dash...",
        isCorrect: false,
        raterComment: "Attempted to read it as a full standard thousands counter, completely breaking usability."
      }
    ]
  },
  {
    text: "Flight number UA-501, boarding at 14:35.",
    expected: "Reading flight code digit-by-digit and dynamic natural time translation.",
    actualBehaviors: [
      {
        modelId: 'gemini',
        output: "U A five zero one, boarding at fourteen thirty-five.",
        isCorrect: true,
        raterComment: "Perfect military/airline phonetic layout."
      },
      {
        modelId: 'grok',
        output: "UA five hundred and one, boarding at... (silence/skipped time sequence)",
        isCorrect: false,
        raterComment: "Skipped the alphanumeric suffix entirely. The phonetic encoder crashed on the time notation."
      }
    ]
  }
];

export const CURATED_BLOG_COMMENTS: BlogCuratedComment[] = [
  // 1. HALLUCINATION / WRONG NUMBERS & CODES
  {
    category: 'hallucination',
    categoryLabel: 'Hallucination & Number Errors',
    languageId: 'ar',
    languageLabel: 'Arabic (ar-MSA)',
    flag: '🇸🇦',
    modelId: 'openai',
    scenario: 'Loan repayment text sequence',
    quote: "خطا في رقم الحساب",
    quoteTranslation: "Wrong account number",
    sentiment: 'negative'
  },
  {
    category: 'hallucination',
    categoryLabel: 'Hallucination & Number Errors',
    languageId: 'ar',
    languageLabel: 'Arabic (ar-MSA)',
    flag: '🇸🇦',
    modelId: 'elevenlabs',
    scenario: 'Water utility notice text sequence',
    quote: "This response mentioned the word 'mono', which is not present in the context",
    sentiment: 'negative'
  },
  {
    category: 'hallucination',
    categoryLabel: 'Hallucination & Number Errors',
    languageId: 'ar',
    languageLabel: 'Arabic (ar-MSA)',
    flag: '🇸🇦',
    modelId: 'grok',
    scenario: 'Lussail Stadium information text',
    quote: "هلوسة عند نطق الأرقام",
    quoteTranslation: "Hallucination when pronouncing numbers",
    sentiment: 'negative'
  },
  {
    category: 'hallucination',
    categoryLabel: 'Hallucination & Number Errors',
    languageId: 'ar',
    languageLabel: 'Arabic (ar-MSA)',
    flag: '🇸🇦',
    modelId: 'grok',
    scenario: 'Credit card activation (contained card number 4147-9938-2210-6655)',
    quote: "Hallucinations, extra content and missing words within the numbers",
    sentiment: 'negative'
  },
  {
    category: 'hallucination',
    categoryLabel: 'Hallucination & Number Errors',
    languageId: 'ar',
    languageLabel: 'Arabic (ar-MSA)',
    flag: '🇸🇦',
    modelId: 'grok',
    scenario: 'Artemis I review statement',
    quote: "Hallucination: '22' instead of '12'",
    sentiment: 'negative'
  },
  {
    category: 'hallucination',
    categoryLabel: 'Hallucination & Number Errors',
    languageId: 'ar',
    languageLabel: 'Arabic (ar-MSA)',
    flag: '🇸🇦',
    modelId: 'azure',
    scenario: 'Complaint reference confirmation',
    quote: "رقم البلاغ خطا",
    quoteTranslation: "Complaint number is wrong",
    sentiment: 'negative'
  },
  {
    category: 'hallucination',
    categoryLabel: 'Hallucination & Number Errors',
    languageId: 'ar',
    languageLabel: 'Arabic (ar-MSA)',
    flag: '🇸🇦',
    modelId: 'azure',
    scenario: 'World Cup finals summary',
    quote: "يخ 19 ديسمبر / 4-2 بعد تعادل مذهل 3-3 خلال / Extra Content",
    quoteTranslation: "December 19 / 4-2 after dynamic 3-3 tie during (Extra Content)",
    sentiment: 'negative'
  },
  {
    category: 'hallucination',
    categoryLabel: 'Hallucination & Number Errors',
    languageId: 'pt',
    languageLabel: 'Portuguese (pt-BR)',
    flag: '🇧🇷',
    modelId: 'azure',
    scenario: 'Complaint ID COMP-PG-7766 verification',
    quote: "The audio said 'COMP-PG-76666' instead of 'COMP-PG-7766'",
    sentiment: 'negative'
  },
  {
    category: 'hallucination',
    categoryLabel: 'Hallucination & Number Errors',
    languageId: 'pt',
    languageLabel: 'Portuguese (pt-BR)',
    flag: '🇧🇷',
    modelId: 'grok',
    scenario: 'Artemis I technical sheet',
    quote: "Extra word inserted between 'NASA' and 'e pros'",
    sentiment: 'negative'
  },
  {
    category: 'hallucination',
    categoryLabel: 'Hallucination & Number Errors',
    languageId: 'ja',
    languageLabel: 'Japanese (ja-JP)',
    flag: '🇯🇵',
    modelId: 'elevenlabs',
    scenario: 'Booking number with hyphens',
    quote: "The hyphen was misread as ten",
    sentiment: 'negative'
  },
  {
    category: 'hallucination',
    categoryLabel: 'Hallucination & Number Errors',
    languageId: 'ja',
    languageLabel: 'Japanese (ja-JP)',
    flag: '🇯🇵',
    modelId: 'azure',
    scenario: 'J-POP culture sentence text',
    quote: "The script says 'Je-poppu', but it is pronounced as 'Je-pi opi zu' in the audio",
    sentiment: 'negative'
  },
  {
    category: 'hallucination',
    categoryLabel: 'Hallucination & Number Errors',
    languageId: 'vi',
    languageLabel: 'Vietnamese (vi-VN)',
    flag: '🇻🇳',
    modelId: 'elevenlabs',
    scenario: 'Banking user ID @nguyen_minh verification',
    quote: "@nguyen_minh / đọc không có minh + từ nhiễu loạn không có trong văn bản",
    quoteTranslation: "read incorrectly ('minh' omitted) + words not in text appeared",
    sentiment: 'negative'
  },

  // 2. SEVERE MISPRONUNCIATION — JAPANESE
  {
    category: 'mispronunciation',
    categoryLabel: 'Severe Mispronunciation',
    languageId: 'ja',
    languageLabel: 'Japanese (ja-JP)',
    flag: '🇯🇵',
    modelId: 'azure',
    scenario: 'News article describing Narita Airport & Asahi Shimbun',
    quote: "Several key words are badly mispronounced, including 'Narita Airport,' 'luxury goods,' 'unreported,' 'Bloomberg Japan,' and 'Asahi Shimbun.'",
    sentiment: 'negative'
  },
  {
    category: 'mispronunciation',
    categoryLabel: 'Severe Mispronunciation',
    languageId: 'ja',
    languageLabel: 'Japanese (ja-JP)',
    flag: '🇯🇵',
    modelId: 'azure',
    scenario: 'Booking reference XCQ-7714',
    quote: "Not read properly: 出雲, XCQ, 72時間前, 再度状況を — Irregular Pacing",
    sentiment: 'negative'
  },
  {
    category: 'mispronunciation',
    categoryLabel: 'Severe Mispronunciation',
    languageId: 'ja',
    languageLabel: 'Japanese (ja-JP)',
    flag: '🇯🇵',
    modelId: 'azure',
    scenario: 'Vocabulary check: 平等 (equality)',
    quote: "平等 is read as 'heitou', but it should be 'byoudou'",
    sentiment: 'negative'
  },
  {
    category: 'mispronunciation',
    categoryLabel: 'Severe Mispronunciation',
    languageId: 'ja',
    languageLabel: 'Japanese (ja-JP)',
    flag: '🇯🇵',
    modelId: 'azure',
    scenario: 'Vocabulary check: 思索 (contemplation)',
    quote: "思索 is read as 'osaku', but it should be 'shisaku'",
    sentiment: 'negative'
  },
  {
    category: 'mispronunciation',
    categoryLabel: 'Severe Mispronunciation',
    languageId: 'ja',
    languageLabel: 'Japanese (ja-JP)',
    flag: '🇯🇵',
    modelId: 'elevenlabs',
    scenario: 'Adverb: 酷く (severely)',
    quote: "酷く (hodoku) / (kudoku) — Mispronunciation",
    sentiment: 'negative'
  },
  {
    category: 'mispronunciation',
    categoryLabel: 'Severe Mispronunciation',
    languageId: 'ja',
    languageLabel: 'Japanese (ja-JP)',
    flag: '🇯🇵',
    modelId: 'gemini',
    scenario: 'Character name of Death Note: 夜神月 (Yagami Light)',
    quote: "夜神月 yagami raito — Severe Mispronunciation",
    sentiment: 'negative'
  },

  // 3. ROBOTIC VOICE
  {
    category: 'robotic',
    categoryLabel: 'Robotic Cadence & Rhythm',
    languageId: 'pt',
    languageLabel: 'Portuguese (pt-BR)',
    flag: '🇧🇷',
    modelId: 'openai',
    scenario: 'Speech synthesis fluency evaluation',
    quote: "Audio has very good pronunciation, but the rhythm of the voice sounds robotic",
    sentiment: 'negative'
  },
  {
    category: 'robotic',
    categoryLabel: 'Robotic Cadence & Rhythm',
    languageId: 'pt',
    languageLabel: 'Portuguese (pt-BR)',
    flag: '🇧🇷',
    modelId: 'openai',
    scenario: 'Storytelling reading statement',
    quote: "A leitura não tem naturalidade, é como se fosse uma voz robotizada",
    quoteTranslation: "The reading has no naturalness, it's like a robotic voice",
    sentiment: 'negative'
  },
  {
    category: 'robotic',
    categoryLabel: 'Robotic Cadence & Rhythm',
    languageId: 'pt',
    languageLabel: 'Portuguese (pt-BR)',
    flag: '🇧🇷',
    modelId: 'azure',
    scenario: 'Narrative description reading task',
    quote: "This audio sounds unnatural, without pauses",
    sentiment: 'negative'
  },
  {
    category: 'robotic',
    categoryLabel: 'Robotic Cadence & Rhythm',
    languageId: 'hi',
    languageLabel: 'Hindi (hi-IN)',
    flag: '🇮🇳',
    modelId: 'azure',
    scenario: 'News briefing sentence readout',
    quote: "Robotic voice lag rha hai",
    quoteTranslation: "It feels like a robotic voice",
    sentiment: 'negative'
  },
  {
    category: 'robotic',
    categoryLabel: 'Robotic Cadence & Rhythm',
    languageId: 'en',
    languageLabel: 'English (en-US)',
    flag: '🇺🇸',
    modelId: 'openai',
    scenario: 'Statement audio evaluation feedback',
    quote: "Voice sounded like it was in a distance from where I could hear it from",
    sentiment: 'negative'
  },
  {
    category: 'robotic',
    categoryLabel: 'Robotic Cadence & Rhythm',
    languageId: 'ja',
    languageLabel: 'Japanese (ja-JP)',
    flag: '🇯🇵',
    modelId: 'cartesia',
    scenario: 'Pronunciation check: 縁に, 束の間, 愛しき',
    quote: "There are three bad pronunciations for '縁に, 束の間, 愛しき', and overall the tones and accents are horribly bad",
    sentiment: 'negative'
  },

  // 4. FILLER WORDS NOT HANDLED
  {
    category: 'filler',
    categoryLabel: 'Filler Words handling (ừm,ờ)',
    languageId: 'vi',
    languageLabel: 'Vietnamese (vi-VN)',
    flag: '🇻🇳',
    modelId: 'openai',
    scenario: 'Phrasing with natural vocal fillers',
    quote: "Filler words ('ừm', 'ờ') should not be read aloud",
    sentiment: 'negative'
  },
  {
    category: 'filler',
    categoryLabel: 'Filler Words handling (ừm,ờ)',
    languageId: 'vi',
    languageLabel: 'Vietnamese (vi-VN)',
    flag: '🇻🇳',
    modelId: 'minimax',
    scenario: 'Phrasing with natural vocal fillers',
    quote: "Filler words ('ừm', 'ờ') should not be read aloud",
    sentiment: 'negative'
  },
  {
    category: 'filler',
    categoryLabel: 'Filler Words handling (ừm,ờ)',
    languageId: 'vi',
    languageLabel: 'Vietnamese (vi-VN)',
    flag: '🇻🇳',
    modelId: 'cartesia',
    scenario: 'Dialog flow with micro-fillers',
    quote: "thiếu từ 'ừm' và nghe như giọng máy đọc vì từ 'ờ' nghe như kiểu đọc chữ",
    quoteTranslation: "missing 'ừm' and sounds machine-read because 'ờ' is pronounced too clearly and doesn't sound like a natural filler",
    sentiment: 'negative'
  },
  {
    category: 'filler',
    categoryLabel: 'Filler Words handling (ừm,ờ)',
    languageId: 'vi',
    languageLabel: 'Vietnamese (vi-VN)',
    flag: '🇻🇳',
    modelId: 'elevenlabs',
    scenario: 'Spoken filler task evaluations',
    quote: "The filler words are not natural",
    sentiment: 'negative'
  },

  // 5. POSITIVE COMMENTS — GEMINI
  {
    category: 'positive',
    categoryLabel: 'Class-Leading Gemini Positives',
    languageId: 'ar',
    languageLabel: 'Arabic (ar-MSA)',
    flag: '🇸🇦',
    modelId: 'gemini',
    scenario: 'Interactive conversation test',
    quote: "The audio is perfect",
    sentiment: 'positive'
  },
  {
    category: 'positive',
    categoryLabel: 'Class-Leading Gemini Positives',
    languageId: 'ar',
    languageLabel: 'Arabic (ar-MSA)',
    flag: '🇸🇦',
    modelId: 'gemini',
    scenario: 'Anchor reading simulation',
    quote: "The audio is clear and natural",
    sentiment: 'positive'
  },
  {
    category: 'positive',
    categoryLabel: 'Class-Leading Gemini Positives',
    languageId: 'ar',
    languageLabel: 'Arabic (ar-MSA)',
    flag: '🇸🇦',
    modelId: 'gemini',
    scenario: 'Syntactic parsing and breath pacing',
    quote: "افضل ومرتب من حيث الوقفات",
    quoteTranslation: "Best and most organized in terms of pauses",
    sentiment: 'positive'
  },
  {
    category: 'positive',
    categoryLabel: 'Class-Leading Gemini Positives',
    languageId: 'en',
    languageLabel: 'English (en-US)',
    flag: '🇺🇸',
    modelId: 'gemini',
    scenario: 'Auditory storytelling read simulation',
    quote: "The audio is clear, very expressive and natural sounding. The pacing is good",
    sentiment: 'positive'
  },
  {
    category: 'positive',
    categoryLabel: 'Class-Leading Gemini Positives',
    languageId: 'pt',
    languageLabel: 'Portuguese (pt-BR)',
    flag: '🇧🇷',
    modelId: 'gemini',
    scenario: 'Fluency sentence evaluation',
    quote: "Audio has perfect pronunciation and a smooth rhythm that makes it sound very natural, like a native speaker",
    sentiment: 'positive'
  },
  {
    category: 'positive',
    categoryLabel: 'Class-Leading Gemini Positives',
    languageId: 'pt',
    languageLabel: 'Portuguese (pt-BR)',
    flag: '🇧🇷',
    modelId: 'gemini',
    scenario: 'Colloquial conversations task',
    quote: "Voz muito fluida e pronúncia clara e boa",
    sentiment: 'positive'
  },
  {
    category: 'positive',
    categoryLabel: 'Class-Leading Gemini Positives',
    languageId: 'ja',
    languageLabel: 'Japanese (ja-JP)',
    flag: '🇯🇵',
    modelId: 'gemini',
    scenario: 'Customer support response dialogue',
    quote: "音声は自然でクリアに聞こえる",
    quoteTranslation: "The audio sounds natural and clear",
    sentiment: 'positive'
  }
];

