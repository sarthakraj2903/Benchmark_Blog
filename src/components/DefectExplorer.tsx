import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, Zap, ShieldAlert, Sparkles, MessageSquare, HelpCircle } from 'lucide-react';
import { MODELS, RATER_QUOTES } from '../data';
import MockAudioPlayer from './MockAudioPlayer';

export default function DefectExplorer() {
  const [activeDefectTab, setActiveDefectTab] = useState<'robotic' | 'mispronounce'>('robotic');

  const filteredQuotes = RATER_QUOTES.filter((q) => {
    if (activeDefectTab === 'robotic') {
      return q.defectTag === 'robotic';
    } else {
      return q.defectTag === 'mispronunciation';
    }
  });

  return (
    <section id="defect-explorer" className="border-b border-white/10 py-12">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-none border border-editorial-orange/20 bg-editorial-orange/5 px-3 py-1 text-xs font-mono text-editorial-orange">
          <ShieldAlert className="h-3.5 w-3.5" />
          <span>FINDINGS 2 & 3: THE DEFECT SPIKES</span>
        </div>
        <h2 className="mt-3 font-sans text-3xl font-light tracking-tighter text-white">
          Why Models <span className="italic font-serif">Crack Outside English</span>
        </h2>
        <p className="mt-2 text-white/70 max-w-3xl text-sm md:text-base leading-relaxed font-light">
          Standard synthetic evaluations give high scores for basic signal-to-noise ratios. But human ears are sensitive to cultural mismatch. 
          The data exposes two critical failure patterns: <strong className="text-rose-400 font-medium">robotic stagnation</strong> and <strong className="text-amber-400 font-medium">grapheme-to-phoneme collapses</strong>.
        </p>
      </div>

      {/* Selector Tabs */}
      <div className="mb-6 border-b border-white/10 flex">
        <button
          onClick={() => setActiveDefectTab('robotic')}
          className={`pb-3 px-6 text-sm font-semibold transition-all relative cursor-pointer ${
            activeDefectTab === 'robotic' ? 'text-rose-400 font-bold' : 'text-white/40 hover:text-white'
          }`}
        >
          <span>The Robotic Voice Crisis (Microsoft & OpenAI)</span>
          {activeDefectTab === 'robotic' && (
            <motion.div
              layoutId="defectBorder"
              className="absolute bottom-0 left-0 right-0 h-[3px] bg-rose-500"
              transition={{ duration: 0.2 }}
            />
          )}
        </button>
        <button
          onClick={() => setActiveDefectTab('mispronounce')}
          className={`pb-3 px-6 text-sm font-semibold transition-all relative cursor-pointer ${
            activeDefectTab === 'mispronounce' ? 'text-amber-400 font-bold' : 'text-white/40 hover:text-white'
          }`}
        >
          <span>The Pronunciation Cliff (xAI Grok Case Study)</span>
          {activeDefectTab === 'mispronounce' && (
            <motion.div
              layoutId="defectBorder"
              className="absolute bottom-0 left-0 right-0 h-[3px] bg-amber-500"
              transition={{ duration: 0.2 }}
            />
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Visualized Chart Card (Left 6 Columns) */}
        <div className="lg:col-span-6 bg-white/5 border border-white/10 p-6 rounded-none flex flex-col justify-between">
          <div>
            <h3 className="font-sans text-base font-light text-white mb-4 flex items-center gap-2">
              <Zap className={`h-4.5 w-4.5 ${activeDefectTab === 'robotic' ? 'text-rose-400' : 'text-amber-400'}`} />
              {activeDefectTab === 'robotic' ? 'Robotic Complaint Rate (%) on Human Audits' : 'Severe Phonetic Collapse Rate (%)'}
            </h3>

            {activeDefectTab === 'robotic' ? (
              /* Robotic Complaints UI */
              <div className="space-y-6 pt-2">
                {/* Azure comparative bar */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white/90 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 bg-rose-500" />
                      Microsoft Azure Cognitive
                    </span>
                    <span className="text-white/55 font-mono">13.2% (EN) → <span className="text-rose-400 font-bold">42.6% (JA)</span></span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-[10px] font-mono text-white/40 flex justify-between">
                      <span>ENGLISH</span>
                      <span>13.2%</span>
                    </div>
                    <div className="h-2 w-full bg-black/65 overflow-hidden">
                      <div className="h-full bg-white/20" style={{ width: '13.2%' }} />
                    </div>
                    <div className="text-[10px] font-mono text-rose-400 flex justify-between">
                      <span>JAPANESE</span>
                      <span>42.6% (3.2x increase)</span>
                    </div>
                    <div className="h-2.5 w-full bg-black/65 overflow-hidden border border-rose-500/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '42.6%' }}
                        className="h-full bg-rose-500"
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                </div>

                {/* OpenAI comparative bar */}
                <div className="space-y-2 pt-2 border-t border-white/5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white/90 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 bg-purple-400" />
                      OpenAI TTS
                    </span>
                    <span className="text-white/55 font-mono">18.0% (EN) → <span className="text-purple-400 font-bold">49.2% (VI)</span></span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-[10px] font-mono text-white/40 flex justify-between">
                      <span>ENGLISH</span>
                      <span>18.0%</span>
                    </div>
                    <div className="h-2 w-full bg-black/65 overflow-hidden">
                      <div className="h-full bg-white/20" style={{ width: '18.0%' }} />
                    </div>
                    <div className="text-[10px] font-mono text-purple-400 flex justify-between">
                      <span>VIETNAMESE</span>
                      <span>49.2% (2.7x increase)</span>
                    </div>
                    <div className="h-2.5 w-full bg-black/65 overflow-hidden border border-purple-500/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '49.2%' }}
                        className="h-full bg-purple-500"
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Mispronunciation Gaps (Grok Case Study) */
              <div className="space-y-4 pt-2">
                <p className="text-xs text-white/60 leading-relaxed font-light">
                  xAI Grok TTS features an extraordinary discrepancy. While the model handles phonetic structures in 
                  English elegantly, its phonology pipeline collapses on non-Latin layouts:
                </p>

                <div className="space-y-3 font-mono">
                  {/* English */}
                  <div className="bg-black/40 p-2.5 rounded-none border border-white/10 flex justify-between items-center">
                    <span className="text-xs text-white/60">English (en)</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-black/40 overflow-hidden">
                        <div className="h-full bg-white/20" style={{ width: '1.6%' }} />
                      </div>
                      <span className="text-xs text-white/40 font-bold">1.6%</span>
                    </div>
                  </div>
                  {/* Arabic */}
                  <div className="bg-black/40 p-2.5 rounded-none border border-white/10 flex justify-between items-center">
                    <span className="text-xs text-white/80">Arabic (ar)</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-black/40 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: '32.3%' }}
                          className="h-full bg-amber-500"
                          viewport={{ once: true }}
                        />
                      </div>
                      <span className="text-xs text-amber-500 font-bold">32.3%</span>
                    </div>
                  </div>
                  {/* Japanese */}
                  <div className="bg-amber-500/5 p-2.5 rounded-none border border-amber-500/20 flex justify-between items-center">
                    <span className="text-xs font-bold text-white">Japanese (ja)</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-black/40 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: '37.0%' }}
                          className="h-full bg-amber-400"
                          viewport={{ once: true }}
                        />
                      </div>
                      <span className="text-xs text-amber-400 font-bold">37.0% <span className="text-[9px] text-white/40 font-normal">(23x spike)</span></span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-amber-500/5 rounded-none border border-amber-500/25 text-[11px] text-white/80 space-y-1">
                  <div className="font-bold text-amber-400 flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5" /> Grapheme-to-Phoneme Fault Line
                  </div>
                  <p className="font-light leading-relaxed">
                    Raters observed that Grok fails to detect language-specific reading markers. It defaults to spelling out letters or reading strings transliterated literally into standard English syllables.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 text-[10px] text-white/40 font-mono">
            SOURCE: TTS HUMAN RATINGS METRICS • defect_tags COLUMNS
          </div>
        </div>

        {/* Verbatim comments (Right 6 Columns) */}
        <div className="lg:col-span-6 bg-white/5 border border-white/10 p-6 rounded-none flex flex-col justify-between">
          <div>
            <h3 className="font-sans text-xs font-mono text-white/40 uppercase tracking-widest mb-4 flex items-center gap-1.5">
              <MessageSquare className="h-3.5 w-3.5" />
              Verbatim Rater Comments ({filteredQuotes.length} Verified)
            </h3>

            <div className="space-y-4">
              {filteredQuotes.map((q, idx) => {
                const model = MODELS[q.modelId];
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="p-4 bg-black/60 border border-white/10 rounded-none relative group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span
                          className="text-xs font-mono font-semibold"
                          style={{ color: model.color }}
                        >
                          {model.name}
                        </span>
                        <span className="text-[10px] font-mono text-white/40 uppercase bg-white/5 px-2 py-0.5 rounded-none border border-white/10">
                          {q.languageId === 'ja' ? '🇯🇵 Japanese' : q.languageId === 'vi' ? '🇻🇳 Vietnamese' : '🇸🇦 Arabic'}
                        </span>
                      </div>
                      <p className="text-white/80 text-xs md:text-sm leading-relaxed italic font-serif">
                        "{q.quote}"
                      </p>
                    </div>

                    {/* Integrated interactive defect signal simulation */}
                    <MockAudioPlayer 
                      modelId={q.modelId} 
                      languageId={q.languageId} 
                      defectTag={q.defectTag} 
                      quoteText={q.quote} 
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>

          {activeDefectTab === 'mispronounce' && (
            <div className="mt-4 p-3.5 bg-rose-500/5 rounded-none border border-rose-500/10 space-y-1">
              <div className="text-xs font-bold text-rose-400 flex items-center gap-1">
                🔬 Phonological Artifact Analysis
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed font-light">
                Raters describe Grok reading <strong>"mAh"</strong> as <strong>"nea heart"</strong>. 
                This indicates a complete misalignment in the grapheme tokenizer, which fails to correctly contextualize shorthand scientific metric abbreviations when wrapping multi-line text blocks.
              </p>
            </div>
          )}

          {activeDefectTab === 'robotic' && (
            <div className="mt-4 p-3.5 bg-[#F27D26]/5 rounded-none border border-[#F27D26]/15 space-y-1">
              <div className="text-xs font-bold text-editorial-orange flex items-center gap-1">
                🗣️ ElevenLabs & Gemini Resilience
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed font-light">
                By contrast, ElevenLabs and Gemini keep their robot complaints strictly below 12% globally. ElevenLabs owns a <strong>5.0% robot rate</strong>, relying on heavily cached organic sound modules that blend breathing cues and micro-fillers.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
