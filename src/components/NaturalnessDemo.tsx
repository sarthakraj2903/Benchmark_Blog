import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MessageSquare, AlertCircle, Headphones, CheckCircle2, XCircle } from 'lucide-react';
import { ALPHANUMERIC_CASES, MODELS } from '../data';
import { ModelId } from '../types';

export default function NaturalnessDemo() {
  const [activeCaseIdx, setActiveCaseIdx] = useState<number>(0);
  const [selectedBehaviorModel, setSelectedBehaviorModel] = useState<ModelId>('gemini');

  const currentCase = ALPHANUMERIC_CASES[activeCaseIdx];

  // If the model behavior isn't present in currentCase, auto fallback to first available
  const availableBehaviors = currentCase.actualBehaviors;
  const currentBehavior = availableBehaviors.find((b) => b.modelId === selectedBehaviorModel) || availableBehaviors[0];

  return (
    <section id="naturalness-axis" className="border-b border-white/10 py-12">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-none border border-editorial-orange/20 bg-editorial-orange/5 px-3 py-1 text-xs font-mono text-editorial-orange">
          <Sparkles className="h-3.5 w-3.5" />
          <span>FINDING 5: ALPHANUMERICS & FILLERS</span>
        </div>
        <h2 className="mt-3 font-sans text-3xl font-light tracking-tighter text-white">
          The Alphanumeric <span className="italic font-serif">Fault Line</span>
        </h2>
        <p className="mt-2 text-white/70 max-w-3xl text-sm md:text-base leading-relaxed font-light">
          While raw voice metrics sound pristine on poetic paragraphs, the absolute breaking point for real-world deployment is 
          <strong className="text-white font-medium"> alphanumeric synthesis</strong> (credit cards, booking refs, ID codes) and <strong className="text-white font-medium">organic speech fillers</strong> ("umm", "uh").
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Scenarios Panel (Left 5-columns) */}
        <div className="lg:col-span-4 space-y-4" id="scenes-selectors-container">
          <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block font-bold">
            SELECT A REAL-WORLD TEST STRING
          </span>

          {ALPHANUMERIC_CASES.map((alphacase, idx) => {
            const isSelected = idx === activeCaseIdx;
            return (
              <button
                key={idx}
                onClick={() => {
                  setActiveCaseIdx(idx);
                  // Grab first available model in the new case
                  setSelectedBehaviorModel(alphacase.actualBehaviors[0].modelId);
                }}
                className={`w-full text-left p-5 rounded-none border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white/10 border-editorial-orange'
                    : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10'
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className={`text-[10px] font-mono font-bold ${isSelected ? 'text-editorial-orange' : 'text-white/40'}`}>
                    TEST SCENARIO 0{idx + 1}
                  </span>
                  <Headphones className={`h-3.5 w-3.5 ${isSelected ? 'text-editorial-orange' : 'text-white/30'}`} />
                </div>
                <div className="font-mono text-sm font-bold text-white mb-2 leading-relaxed bg-black/60 p-2.5 rounded-none border border-white/10">
                  "{alphacase.text}"
                </div>
                <p className="text-white/60 text-xs font-light">
                  <strong>Expected:</strong> {alphacase.expected}
                </p>
              </button>
            );
          })}

          <div className="p-4 bg-white/5 border border-white/10 rounded-none space-y-1.5 text-xs text-white/60 leading-relaxed md:block hidden font-light">
            <span className="font-bold text-white/80 block">💡 Why this matters:</span>
            Every customer support hotline, IVR bot, and checkout terminal relies on perfect alphanumeric repetition. 
            If a model misreads <code className="text-editorial-orange text-[11px] font-mono font-bold">"4471-8829"</code> as <code className="text-rose-400 text-[11px] font-mono font-bold">"forty-four seventy-one"</code>, the user fails the security prompt.
          </div>
        </div>

        {/* Model Execution comparative container (Right 8-columns) */}
        <div className="lg:col-span-8 bg-white/5 border border-white/10 p-6 rounded-none flex flex-col justify-between" id="model-behavior-explorer">
          <div>
            <div className="flex justify-between items-center mb-5 border-b border-white/10 pb-3">
              <span className="text-xs font-mono text-white/40 uppercase tracking-widest">
                Phonetic Grapheme-to-Speech Expansion
              </span>
              <span className="text-[10px] font-mono text-white/50 bg-white/5 p-1.5 rounded-none uppercase border border-white/10">
                AUDITOR REPORT
              </span>
            </div>

            {/* Model Selector tabs inside current case */}
            <div className="flex flex-wrap gap-1.5 mb-6" id="alphanumeric-model-tabs">
              {availableBehaviors.map((beh) => {
                const model = MODELS[beh.modelId];
                const isActive = selectedBehaviorModel === beh.modelId;
                return (
                  <button
                    key={beh.modelId}
                    onClick={() => setSelectedBehaviorModel(beh.modelId)}
                    className={`px-3 py-1.5 rounded-none text-xs font-mono font-bold border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'bg-black/60 text-white/40 border-white/10 hover:border-white/20 hover:text-white'
                    }`}
                    style={{ borderColor: isActive ? `${model.color}` : undefined }}
                  >
                    <span className="mr-1.5" style={{ color: model.color }}>■</span>
                    {model.name}
                  </button>
                );
              })}
            </div>

            {/* Animacy block for text results */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCaseIdx}-${selectedBehaviorModel}`}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-5"
              >
                {/* Simulated Phonation / Transcription */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider block">
                    Spoken Phonetic Output Transcript
                  </span>
                  <div className="p-5 rounded-none bg-black/65 relative border border-white/10 overflow-hidden flex flex-col justify-center min-h-[90px]">
                    <p className="font-mono text-sm md:text-base font-bold text-white font-medium pr-10">
                      "{currentBehavior.output}"
                    </p>

                    {/* Animated Waveform decoration */}
                    <div className="flex gap-0.5 items-end absolute bottom-3 right-4 h-5 opacity-45">
                      <div className="w-[3px] bg-editorial-orange h-2 animate-pulse" />
                      <div className="w-[3px] bg-editorial-orange h-4 animate-pulse" style={{ animationDelay: '0.1s' }} />
                      <div className="w-[3px] bg-editorial-orange h-3 animate-pulse" style={{ animationDelay: '0.2s' }} />
                      <div className="w-[3px] bg-editorial-orange h-1 animate-pulse" style={{ animationDelay: '0.3s' }} />
                    </div>
                  </div>
                </div>

                {/* Accuracy Status Badge */}
                <div className={`p-3 rounded-none border flex items-start gap-2 ${
                  currentBehavior.isCorrect 
                    ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-300' 
                    : 'bg-rose-500/5 border-rose-500/20 text-rose-300'
                }`}>
                  {currentBehavior.isCorrect ? (
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-500 mt-0.5" />
                  ) : (
                    <XCircle className="h-4.5 w-4.5 shrink-0 text-rose-500 mt-0.5" />
                  )}
                  <div>
                    <span className="text-xs font-bold block mb-0.5 font-sans">
                      {currentBehavior.isCorrect ? 'Accurate Spelling Sequence' : 'Failed Transcription Path'}
                    </span>
                    <p className="text-[11px] text-white/60 font-light">
                      {currentBehavior.isCorrect 
                        ? 'Model successfully isolates the alphanumeric tokens and breaks them into easily intelligible spoken segments matching native rater preferences.' 
                        : 'Model attempts to translate the numeric elements into compounding decimal phrases, creating serious verification pipeline failures.'}
                    </p>
                  </div>
                </div>

                {/* Audit Comments */}
                <div className="p-4 bg-black/40 rounded-none border border-white/10 text-xs text-white/80 leading-relaxed space-y-1.5 font-light">
                  <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest flex items-center gap-1 font-bold">
                    <MessageSquare className="h-3 w-3" /> VERBATIM NATIVE SPEAKER AUDIT
                  </div>
                  <p className="italic font-serif text-white/90">
                    "{currentBehavior.raterComment}"
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 border-t border-white/10 pt-4 text-[10px] text-white/40 font-mono flex items-center justify-between">
            <span>AUDIT METRICS</span>
            <span className="text-[#F27D26] font-bold">⚠️ DIGITAL NOISE CRITICAL ON DECIMALS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
