import { useState } from 'react';
import { LANGUAGES, LANGUAGE_RANKS, MODELS } from '../data';
import { LanguageId } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Globe2, AlertTriangle, ArrowRight } from 'lucide-react';

export default function LeaderboardSection() {
  const [selectedLang, setSelectedLang] = useState<LanguageId>('en');

  const currentRanks = LANGUAGE_RANKS[selectedLang];
  const langInfo = LANGUAGES.find((l) => l.id === selectedLang)!;

  // Maximum winRate to scale the chart bars proportionately
  const maxWinRate = Math.max(...Object.values(LANGUAGE_RANKS).flatMap((ranks) => ranks.map((r) => r.winRate)));

  return (
    <section id="multilingual-leaderboard" className="border-b border-white/10 py-12">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-none border border-editorial-orange/20 bg-editorial-orange/5 px-3 py-1 text-xs font-mono text-editorial-orange">
          <Globe2 className="h-3.5 w-3.5" />
          <span>FINDING 1: THE ENGLISH EVAL ILLUSION</span>
        </div>
        <h2 className="mt-3 font-sans text-3xl font-light tracking-tighter text-white">
          The Myth of the <span className="italic font-serif">English Leaderboard</span>
        </h2>
        <p className="mt-2 text-white/70 max-w-3xl text-sm md:text-base leading-relaxed font-light">
          In English, TTS models look remarkably close—Azure, ElevenLabs, and Gemini are separated by single digits. 
          But once you step outside the Anglophone sphere, models undergo a dramatic <span className="font-semibold text-editorial-orange">multilingual collapse</span>.
        </p>
      </div>

      {/* Language Tabs */}
      <div className="flex flex-wrap gap-1.5 mb-6" id="language-tab-container">
        {LANGUAGES.map((lang) => {
          const isActive = selectedLang === lang.id;
          return (
            <button
              key={lang.id}
              id={`lang-tab-${lang.id}`}
              onClick={() => setSelectedLang(lang.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-none text-xs md:text-sm font-medium transition-all cursor-pointer border ${
                isActive
                  ? 'bg-editorial-orange/15 text-white border-editorial-orange font-semibold'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>{lang.flag}</span>
              <span>{lang.name}</span>
            </button>
          );
        })}
      </div>

      {/* Leaderboard grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Interactive Chart Panel (Left 7-columns) */}
        <div className="lg:col-span-7 bg-white/5 border border-white/10 p-6 rounded-none animate-fade-in" id="leaderboard-chart-panel">
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-mono text-white/40 uppercase tracking-widest">
              Live Arena Win-Rate (%) • {langInfo.name} dataset
            </span>
            <span className="text-xs font-mono text-white/30">
              {langInfo.totalVotes.toLocaleString()} human votes
            </span>
          </div>

          <div className="space-y-5">
            <AnimatePresence mode="popLayout">
              {currentRanks.map((rank, index) => {
                const model = MODELS[rank.modelId];
                const pct = (rank.winRate / maxWinRate) * 100;
                
                return (
                  <motion.div
                    key={`${selectedLang}-${rank.modelId}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2, delay: index * 0.03 }}
                    className="flex items-center justify-between gap-4"
                  >
                    {/* Rank indicator & Model Label */}
                    <div className="w-1/3 flex items-center gap-3">
                      <span className="font-mono text-xs text-white/40 w-5 text-right">
                        #{index + 1}
                      </span>
                      <div>
                        <div className="font-sans text-sm font-semibold text-white/90 flex items-center gap-1.5">
                          {model.name}
                          {index === 0 && <Award className="h-3.5 w-3.5 text-editorial-orange fill-editorial-orange/10" />}
                        </div>
                        <span className="text-[10px] font-mono text-white/40 uppercase">{model.creator}</span>
                      </div>
                    </div>

                    {/* Win rate Bar container */}
                    <div className="flex-1">
                      <div className="h-7 w-full bg-black/60 rounded-none overflow-hidden relative border border-white/10">
                        {/* Shimmer/Colored Bar */}
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ type: 'spring', stiffness: 90, damping: 16 }}
                          style={{ backgroundColor: model.color }}
                          className="h-full rounded-none opacity-80 hover:opacity-100 transition-opacity"
                        />
                        <div className="absolute inset-y-0 right-3 flex items-center">
                          <span className="font-mono text-xs font-bold text-white">
                            {rank.winRate}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Dynamic Context & Rationale Panel (Right 5-columns) */}
        <div className="lg:col-span-5 flex flex-col gap-5 justify-between h-full" id="leaderboard-explanation-panel">
          <div className="bg-white/5 border border-white/10 p-6 rounded-none space-y-4">
            <h3 className="font-sans text-lg font-light text-white flex items-center gap-2">
              <span>Rater Consensus for</span>
              <span className="text-editorial-orange font-mono text-sm underline underline-offset-4 decoration-editorial-orange/30">
                {langInfo.name}
              </span>
            </h3>

            {selectedLang === 'en' ? (
              <div className="space-y-3 text-sm text-white/80 leading-relaxed font-light">
                <p>
                  In <strong className="text-white font-medium">English</strong>, rankings are incredibly compressed. 
                  Azure Cognitive and ElevenLabs sound outstanding, giving Gemini a tight race. Raters praise ElevenLabs' 
                  natural pacing and minor breath pauses, and find Azure's neutral tones perfect for corporate layouts.
                </p>
                <div className="p-3 bg-editorial-orange/5 border border-editorial-orange/20 rounded-none text-xs text-editorial-orange flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    <strong>Caution:</strong> Building your product stack using only English evaluation tables creates a massive blindspot. The rankings reverse dramatically as soon as localization is required.
                  </span>
                </div>
              </div>
            ) : selectedLang === 'ja' ? (
              <div className="space-y-3 text-sm text-white/80 leading-relaxed font-light">
                <p>
                  In <strong className="text-white font-medium">Japanese</strong>, the ranking reversal is absolute. 
                  Gemini ascends to an overwhelming <strong className="text-editorial-orange font-mono text-lg">63.0%</strong> win rate, 
                  dominating the Japanese arena.
                </p>
                <div className="py-2.5 px-3 bg-red-500/5 border border-red-500/20 rounded-none space-y-2">
                  <div className="flex items-center gap-2 text-rose-400 text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                    Azure Collapse Detected
                  </div>
                  <p className="text-xs text-white/60">
                    Azure Cognitive’s win rate plummets to just <strong className="text-rose-400">8.0%</strong> (from 24.0% in English)—a 3x collapse. Native Japanese raters cite "severe ancient GPS-voice cadence."
                  </p>
                </div>
              </div>
            ) : selectedLang === 'ar' ? (
              <div className="space-y-3 text-sm text-white/80 leading-relaxed font-light">
                <p>
                  In <strong className="text-white font-medium">Arabic</strong>, Gemini scores <strong className="text-editorial-orange">61.5%</strong>. 
                  Traditional engines struggle with native pharyngeal and guttural sounds, causing major phoneme breakdown.
                </p>
                <p className="text-xs text-white/40 border-l-2 border-white/20 pl-3 italic font-serif">
                  "Traditional providers read Arabic with a blocky, static spelling rhythm that ignores syntactic pauses."
                </p>
              </div>
            ) : selectedLang === 'vi' ? (
              <div className="space-y-3 text-sm text-white/80 leading-relaxed font-light">
                <p>
                  In <strong className="text-white font-medium">Vietnamese</strong>, tonal transitions are the ultimate filter. OpenAI drops to 
                  just <strong className="text-purple-400">14.2%</strong>.
                </p>
                <p className="text-xs text-white/60 bg-black/40 p-2.5 rounded-none border border-white/10">
                  Vietnamese relies on 6 micro-tonal variations. Raters note OpenAI's tone stabilizer introduce high latency gaps, creating a mechanical robotic output.
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-white/80 leading-relaxed font-light">
                <p>
                  In <strong className="text-white font-medium">{langInfo.name}</strong>, Gemini continues to lead comfortably above <strong className="text-editorial-orange">54%</strong>. 
                  ElevenLabs remains the only challenger maintaining a healthy score, while legacy tech stacks slide downstream.
                </p>
              </div>
            )}

            <div className="pt-3 border-t border-white/10 mt-2 flex justify-between items-center text-[11px] text-white/40 font-mono">
              <span>ARENA STATISTICS</span>
              <a href="#defect-explorer" className="text-editorial-orange hover:underline flex items-center gap-1 transition-all">
                Explore Defects <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
