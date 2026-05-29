export type LanguageId = 'en' | 'ar' | 'ja' | 'hi' | 'vi' | 'pt';

export interface LanguageDef {
  id: LanguageId;
  name: string;
  flag: string;
  totalVotes: number;
  totalComments: number;
}

export type ModelId = 'gemini' | 'openai' | 'azure' | 'elevenlabs' | 'grok' | 'cartesia' | 'minimax';

export interface ModelDef {
  id: ModelId;
  name: string;
  creator: string;
  color: string;
}

export interface LanguageRank {
  modelId: ModelId;
  winRate: number; // percentage
  roboticRate: number; // percentage of defect tag
  mispronounceRate: number; // percentage of severe mispronunciation
}

export interface HeadToHeadRecord {
  modelA: ModelId;
  modelB: ModelId;
  languageId: LanguageId | 'all';
  winRateA: number;
  winRateB: number;
  samples: number;
}

export interface RaterQuote {
  languageId: LanguageId;
  modelId: ModelId;
  quote: string;
  sentiment: 'negative' | 'positive';
  defectTag?: 'robotic' | 'mispronunciation' | 'naturalness' | 'general';
}

export interface AlphanumericCase {
  text: string;
  expected: string;
  actualBehaviors: {
    modelId: ModelId;
    output: string;
    isCorrect: boolean;
    raterComment: string;
  }[];
}

export interface BlogCuratedComment {
  category: 'hallucination' | 'mispronunciation' | 'robotic' | 'filler' | 'positive';
  categoryLabel: string;
  languageId: LanguageId;
  languageLabel: string;
  flag: string;
  modelId: ModelId;
  scenario: string;
  quote: string;
  quoteTranslation?: string;
  sentiment: 'positive' | 'negative';
}

