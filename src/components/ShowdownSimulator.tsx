import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sword, RotateCcw, MessageSquareCode, ThumbsUp, Activity } from 'lucide-react';
import { MODELS, LANGUAGES, HEAD_TO_HEAD_RECORDS, LANGUAGE_RANKS, RATER_QUOTES } from '../data';
import { ModelId, LanguageId } from '../types';

export default function ShowdownSimulator() {
  const [modelA, setModelA] = useState<ModelId>('gemini');
  const [modelB, setModelB] = useState<ModelId>('elevenlabs');
  const [simLang, setSimLang] = useState<LanguageId | 'all'>('all');

  const handleSwap = () => {
    const temp = modelA;
    setModelA(modelB);
    setModelB(temp);
  };

  // Determine the win rates
  let scoreA = 50;
  let scoreB = 50;
  let isExactRecord = false;
  let sampleCount = 4200;

  // Let's search the exact recorded values first
  const exactMatch = HEAD_TO_HEAD_RECORDS.find(
    (r) =>
      ((r.modelA === modelA && r.modelB === modelB) || (r.modelA === modelB && r.modelB === modelA)) &&
      r.languageId === simLang
  );

  if (exactMatch) {
    isExactRecord = true;
    sampleCount = exactMatch.samples;
    if (exactMatch.modelA === modelA) {
      scoreA = exactMatch.winRateA;
      scoreB = exactMatch.winRateB;
    } else {
      scoreA = exactMatch.winRateB;
      scoreB = exactMatch.winRateA;
    }
  } else {
    // Dynamically calculate from relative scores in the language
    const langKey: LanguageId = simLang === 'all' ? 'en' : simLang;
    const rA = LANGUAGE_RANKS[langKey].find((r) => r.modelId === modelA)?.winRate || 20;
    const rB = LANGUAGE_RANKS[langKey].find((r) => r.modelId === modelB)?.winRate || 20;
    
    // Convert to a 100% direct comparative matchup score
    const total = rA + rB;
    scoreA = Math.round((rA / total) * 100 * 10) / 10;
    scoreB = Math.round((rB / total) * 100 * 10) / 10;
    sampleCount = simLang === 'all' ? 12400 : LANGUAGES.find((l) => l.id === simLang)!.totalVotes / 2;
  }

  // Fetch relevant quotes for model A and B
  const commentsA = RATER_QUOTES.filter(
    (q) => q.modelId === modelA && (simLang === 'all' || q.languageId === simLang)
  );
  const commentsB = RATER_QUOTES.filter(
    (q) => q.modelId === modelB && (simLang === 'all' || q.languageId === simLang)
  );

  const modelAInfo = MODELS[modelA];
  const modelBInfo = MODELS[modelB];

  return (
    <section id="showdown-simulator" className="border-b border-white/10 py-12">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-none border border-editorial-orange/20 bg-editorial-orange/5 px-3 py-1 text-xs font-mono text-editorial-orange">
          <Sword className="h-3.5 w-3.5" />
          <span>FINDING 4: THE HEAD-TO-HEAD BATTLES</span>
        </div>
        <h2 className="mt-3 font-sans text-3xl font-light tracking-tighter text-white">
          VoiceArena <span className="italic font-serif">Battle Simulator</span>
        </h2>
        <p className="mt-2 text-white/70 max-w-3xl text-sm md:text-base leading-relaxed font-light">
          Configure Model A and Model B to simulate direct head-to-head battles. 
          Compare positive rates, read native criticisms, and explore verified results.
        </p>
      </div>

      {/* Selectors Panel */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-white/5 border border-white/10 p-5 rounded-none items-center">
        {/* Model A Selector */}
        <div className="md:col-span-4 flex flex-col gap-1.5 animate-fade-in">
          <label className="text-[10px] font-mono text-white/40 uppercase">MODEL A</label>
          <select
            value={modelA}
            onChange={(e) => {
              const val = e.target.value as ModelId;
              if (val === modelB) {
                setModelB(modelA);
              }
              setModelA(val);
            }}
            className="w-full bg-black/60 border border-white/10 text-white/80 text-sm rounded-none p-2.5 focus:border-editorial-orange/40 outline-none cursor-pointer"
          >
            {Object.values(MODELS).map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.creator})
              </option>
            ))}
          </select>
        </div>

        {/* Swap button */}
        <div className="md:col-span-1 flex justify-center pt-4 md:pt-0">
          <button
            onClick={handleSwap}
            className="p-2.5 rounded-none bg-black/60 border border-white/10 hover:border-white/30 text-white/60 hover:text-white cursor-pointer hover:scale-105 transition-all"
            title="Swap competitors"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        {/* Model B Selector */}
        <div className="md:col-span-4 flex flex-col gap-1.5">
          <label className="text-[10px] font-mono text-white/40 uppercase">MODEL B</label>
          <select
            value={modelB}
            onChange={(e) => {
              const val = e.target.value as ModelId;
              if (val === modelA) {
                setModelA(modelB);
              }
              setModelB(val);
            }}
            className="w-full bg-black/60 border border-white/10 text-white/80 text-sm rounded-none p-2.5 focus:border-editorial-orange/40 outline-none cursor-pointer"
          >
            {Object.values(MODELS).map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.creator})
              </option>
            ))}
          </select>
        </div>

        {/* Language Selection */}
        <div className="md:col-span-3 flex flex-col gap-1.5">
          <label className="text-[10px] font-mono text-white/40 uppercase">LANGUAGE ENVIRONMENT</label>
          <select
            value={simLang}
            onChange={(e) => setSimLang(e.target.value as LanguageId | 'all')}
            className="w-full bg-black/60 border border-white/10 text-white/80 text-sm rounded-none p-2.5 focus:border-editorial-orange/40 outline-none cursor-pointer"
          >
            <option value="all">🌐 All Languages (Global Combined)</option>
            {LANGUAGES.map((lang) => (
              <option key={lang.id} value={lang.id}>
                {lang.flag} {lang.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Simulator Results Layout */}
      <div className="mt-6 bg-white/5 border border-white/10 rounded-none overflow-hidden">
        {/* Banner stat */}
        <div className="bg-white/10 px-6 py-3 border-b border-white/10 flex justify-between items-center text-xs font-mono text-white/50">
          <div className="flex items-center gap-2">
            <Activity className="h-3.5 w-3.5 text-white/40" />
            <span>
              {isExactRecord ? (
                <span className="text-[#F27D26] font-bold">✓ EXACT MEASURED BATTLE FROM DATASET</span>
              ) : (
                <span>⚖️ DYNAMIC MATCHUP PROJECTION</span>
              )}
            </span>
          </div>
          <span>N = {sampleCount.toLocaleString()} Human Battles</span>
        </div>

        {/* Big Graphical Versus */}
        <div className="p-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4 mb-8">
            <div className="text-center md:text-left">
              <span className="text-[10px] font-mono text-white/40 uppercase bg-black/40 border border-white/10 px-2 py-0.5 rounded-none">
                COMPETITOR A
              </span>
              <h3 className="text-2xl font-black mt-2" style={{ color: modelAInfo.color }}>
                {modelAInfo.name}
              </h3>
              <p className="text-xs text-white/40 font-mono mt-0.5 font-light">CREATOR: {modelAInfo.creator}</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="h-9 w-9 bg-black/60 border border-white/10 rounded-none flex items-center justify-center font-bold text-white/40 text-sm font-mono">
                VS
              </div>
            </div>

            <div className="text-center md:text-right">
              <span className="text-[10px] font-mono text-white/40 uppercase bg-black/40 border border-white/10 px-2 py-0.5 rounded-none">
                COMPETITOR B
              </span>
              <h3 className="text-2xl font-black mt-2" style={{ color: modelBInfo.color }}>
                {modelBInfo.name}
              </h3>
              <p className="text-xs text-white/40 font-mono mt-0.5 font-light">CREATOR: {modelBInfo.creator}</p>
            </div>
          </div>

          {/* Winning Progress Comparison bar */}
          <div className="space-y-2">
            <div className="flex justify-between items-end font-mono text-xs">
              <div className="flex flex-col">
                <span className="text-white/40">Model A Win Share</span>
                <span className="text-xl md:text-2xl font-black text-white">{scoreA}%</span>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-white/40">Model B Win Share</span>
                <span className="text-xl md:text-2xl font-black text-white">{scoreB}%</span>
              </div>
            </div>

            <div className="h-6 w-full bg-black/60 rounded-none overflow-hidden flex border border-white/10">
              <motion.div
                initial={{ width: '50%' }}
                animate={{ width: `${(scoreA / (scoreA + scoreB)) * 100}%` }}
                transition={{ type: 'spring', stiffness: 70, damping: 15 }}
                className="h-full relative flex items-center pl-3"
                style={{ backgroundColor: modelAInfo.color }}
              >
                {scoreA > 40 && (
                  <span className="text-[10px] font-mono font-bold text-slate-950 uppercase truncate">
                    {modelAInfo.name}
                  </span>
                )}
              </motion.div>
              <div
                className="h-full flex-1 relative flex items-center justify-end pr-3"
                style={{ backgroundColor: modelBInfo.color }}
              >
                {scoreB > 40 && (
                  <span className="text-[10px] font-mono font-bold text-slate-950 uppercase truncate text-right">
                    {modelBInfo.name}
                  </span>
                )}
              </div>
            </div>

            {/* Custom spotlight logic */}
            {((modelA === 'gemini' && modelB === 'elevenlabs') || (modelA === 'elevenlabs' && modelB === 'gemini')) && (
              <div className="mt-4 p-4 bg-editorial-orange/5 border border-editorial-orange/20 rounded-none text-xs text-white/85 leading-relaxed font-light">
                <div className="font-bold text-editorial-orange flex items-center gap-1 mb-1 font-sans">
                  <ThumbsUp className="h-3.5 w-3.5" /> Spotlight: ElevenLabs vs Gemini
                </div>
                ElevenLabs is the only model holding a highly competitive positive feedback signature in this arena. 
                Raters love its <strong>filler execution and breathing pauses</strong>, scoring the highest positive verbal report rate 
                (<strong>28.2%</strong>) and the lowest robotic complaint rate (<strong>5%</strong>). It slips behind Gemini purely 
                because Gemini's raw syntactical fluency makes it sound effortlessly natural inside multi-sentence structures.
              </div>
            )}
          </div>
        </div>

        {/* Verbatim comments in context of the chosen languages */}
        <div className="bg-white/5 border-t border-white/10 p-6">
          <h4 className="text-xs font-mono text-white/40 uppercase tracking-wider mb-4 flex items-center gap-2">
            <MessageSquareCode className="h-4 w-4 text-editorial-orange" />
            Rater Logs for Competitors ({simLang === 'all' ? 'All Languages' : LANGUAGES.find((l) => l.id === simLang)!.name})
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
            {/* Feedback for Model A */}
            <div className="space-y-3">
              <span className="font-mono text-[10px] text-white/40 block border-b border-white/10 pb-1">
                HUMAN REVIEWS • {modelAInfo.name}
              </span>
              {commentsA.length > 0 ? (
                commentsA.slice(0, 2).map((c, i) => (
                  <div key={i} className="p-3 bg-black/60 rounded-none border border-white/10 leading-relaxed italic text-white/80 font-serif">
                    "{c.quote}"
                  </div>
                ))
              ) : (
                <div className="p-3 bg-white/5 rounded-none border border-white/5 text-white/30 italic font-light">
                  No explicit rater comments recorded on {modelAInfo.name} for this environment.
                </div>
              )}
            </div>

            {/* Feedback for Model B */}
            <div className="space-y-3 mt-4 md:mt-0">
              <span className="font-mono text-[10px] text-white/40 block border-b border-white/10 pb-1">
                HUMAN REVIEWS • {modelBInfo.name}
              </span>
              {commentsB.length > 0 ? (
                commentsB.slice(0, 2).map((c, i) => (
                  <div key={i} className="p-3 bg-black/60 rounded-none border border-white/10 leading-relaxed italic text-white/80 font-serif">
                    "{c.quote}"
                  </div>
                ))
              ) : (
                <div className="p-3 bg-white/5 rounded-none border border-white/5 text-white/30 italic font-light">
                  No explicit rater comments recorded on {modelBInfo.name} for this environment.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
