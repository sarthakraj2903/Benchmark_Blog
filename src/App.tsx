/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookOpen, HelpCircle, LayoutList, Github, ExternalLink, Calendar, User2, BarChart2 } from 'lucide-react';
import LeaderboardSection from './components/LeaderboardSection';
import DefectExplorer from './components/DefectExplorer';
import ShowdownSimulator from './components/ShowdownSimulator';
import NaturalnessDemo from './components/NaturalnessDemo';
import CuratedCommentsFeed from './components/CuratedCommentsFeed';
import AudioComparisonPlayground from './components/AudioComparisonPlayground';
import { METRICS_SUMMARY } from './data';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F4] selection:bg-editorial-orange selection:text-[#0A0A0A] antialiased font-sans flex flex-col justify-between">
      
      {/* Editorial Responsive Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0A0A]/90 backdrop-blur-md px-4 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-7 w-7 rounded-none bg-editorial-orange flex items-center justify-center text-black font-black text-xs font-mono">
              VA
            </div>
            <div>
              <span className="font-sans text-sm font-bold tracking-tight text-white block">
                VoiceArena Research
              </span>
              <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest block">
                Volume 01 / Multilingual Evaluation Framework
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-white/50">
            <span className="md:inline hidden text-white/30">MAY 2026</span>
            <div className="h-1.5 w-1.5 rounded-full bg-editorial-orange animate-pulse" />
            <span className="text-[11px] font-bold text-white/80">DATASET PEER-REVIEWED</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-6xl mx-auto px-4 md:px-8 py-10 md:py-16 space-y-20">
        
        {/* Editorial Title Block */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 border-b border-white/10 pb-8" id="blog-hero">
          <div className="flex-1 space-y-3">
            <p className="text-editorial-orange text-xs font-bold tracking-[0.25em] uppercase">Volume 01 / Research Report</p>
            <h1 className="text-5xl md:text-7xl font-sans font-light leading-[0.85] tracking-tighter text-white">
              THE MULTILINGUAL <br className="hidden md:inline" />
              <span className="italic font-serif text-white/90 uppercase">Collapse</span>
            </h1>
            <p className="font-serif italic text-xl text-white/80 leading-relaxed max-w-2xl pt-2">
              "Models that look competitive in English completely collapse in non-English languages... this is the story no automated benchmark can tell."
            </p>
          </div>
          <div className="flex gap-8 border-l border-white/10 pl-8 pt-2" id="header-stats-panel">
            <div>
              <div className="text-3xl md:text-4xl font-mono leading-none tracking-tighter font-light text-white">50,061</div>
              <p className="text-[9px] uppercase tracking-widest text-[#F27D26]/80 mt-1 font-bold">Human Votes</p>
              <div className="mt-6 text-3xl md:text-4xl font-mono leading-none tracking-tighter font-light text-white">06</div>
              <p className="text-[9px] uppercase tracking-widest text-[#F27D26]/80 mt-1 font-bold">Languages</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-mono leading-none tracking-tighter font-light text-white">05</div>
              <p className="text-[9px] uppercase tracking-widest text-[#F27D26]/80 mt-1 font-bold">TTS Engines</p>
              <div className="mt-6 text-3xl md:text-4xl font-mono leading-none tracking-tighter font-light text-white">35,801</div>
              <p className="text-[9px] uppercase tracking-widest text-[#F27D26]/80 mt-1 font-bold">Comments</p>
            </div>
          </div>
        </div>

        {/* Stats Bento Grid styled layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="stats-banner-bento">
          <div className="bg-white/5 border border-white/10 p-5 rounded-none">
            <span className="font-mono text-[9px] text-[#F27D26] uppercase block mb-1">Total Votes</span>
            <span className="font-sans text-2xl font-bold text-white block">50,061</span>
            <span className="text-[10px] text-white/40 font-mono">Blind Battle Trials</span>
          </div>

          <div className="bg-white/5 border border-white/10 p-5 rounded-none">
            <span className="font-mono text-[9px] text-white/40 uppercase block mb-1">Human Comments</span>
            <span className="font-sans text-2xl font-bold text-white block">35,801</span>
            <span className="text-[10px] text-white/40 font-mono">Qualitative Annotations</span>
          </div>

          <div className="bg-white/5 border border-white/10 p-5 rounded-none">
            <span className="font-mono text-[9px] text-white/40 uppercase block mb-1">Languages</span>
            <span className="font-sans text-2xl font-bold text-white block">6 Global</span>
            <span className="text-[10px] text-white/40 font-mono">Multi-Cultural Raters</span>
          </div>

          <div className="bg-white/5 border border-white/10 p-5 rounded-none">
            <span className="font-mono text-[9px] text-white/40 uppercase block mb-1">TTS Engines</span>
            <span className="font-sans text-2xl font-bold text-white block">5 Evaluated</span>
            <span className="text-[10px] text-white/40 font-mono">Active Model Pool</span>
          </div>
        </div>

        {/* Synopsis and Thesis (Editorial Split Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-white/10 pb-12">
          {/* Thesis Left Block */}
          <div className="md:col-span-5 bg-white/5 p-6 border-l-2 border-editorial-orange rounded-none space-y-3">
            <p className="text-[10px] uppercase tracking-widest text-[#F27D26] font-bold flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5" />
              THE BLOG THESIS
            </p>
            <p className="text-sm text-white/95 leading-relaxed font-light">
              English performance rankings are a comfortable lie. Models that look extraordinarily competitive in English fail to sustain their ratings under real-world localization, exposing severe cultural misalignment and structural bugs.
            </p>
          </div>

          {/* Discussion Right Block */}
          <div className="md:col-span-7 space-y-4">
            <h3 className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em]">METHODOLOGY & HUMAN-RATER CORPUS</h3>
            <p className="text-white/80 text-sm leading-relaxed font-light">
              Our study compiles blind evaluations over a multi-month span, positioning 5 leading speech platforms 
              (Google Gemini, ElevenLabs, OpenAI standard, Microsoft Azure Cognitive, and xAI Grok) in head-to-head combat. 
              Native auditors from <strong>Japan, Saudi Arabia, Vietnam, India, and Brazil</strong> evaluated identical copy sequences. 
              They tagged pronunciation defects ("robotic cadence", "syntactic collapse") and wrote freeform qualitative annotations forming a substantial 35,000 comment corpora.
            </p>
          </div>
        </div>

        {/* Finding 1 React Module */}
        <LeaderboardSection />

        {/* Findings 2 & 3 React Module */}
        <DefectExplorer />

        {/* Finding 4 React Module */}
        <ShowdownSimulator />

        {/* Finding 5 React Module */}
        <NaturalnessDemo />

        {/* Live A/B Robotic vs Natural Comparison Playground */}
        <AudioComparisonPlayground />

        {/* Curated Blog Comments Rater Feed */}
        <CuratedCommentsFeed />

        {/* Model Builders Recommendations */}
        <section id="builders-takeaways" className="space-y-6 py-6 font-sans">
          <div>
            <div className="inline-flex items-center gap-2 rounded-none border border-editorial-orange/25 bg-editorial-orange/5 px-3 py-1 text-xs font-mono text-editorial-orange">
              <LayoutList className="h-3.5 w-3.5" />
              <span>THE ENGINEERING BLUEPRINT</span>
            </div>
            <h2 className="mt-3 font-sans text-2xl font-bold md:text-3xl tracking-tight text-white mb-2">
              Actionable Guide for Model Builders
            </h2>
            <p className="text-white/60 text-sm leading-relaxed max-w-3xl font-light">
              How the world's leading language engineering teams can translate these failure signatures into technical updates for native speaker deployment:
            </p>
          </div>

          <div className="overflow-x-auto rounded-none border border-white/10 bg-white/5">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="bg-white/10 border-b border-white/10 text-white/80 font-mono text-[10px] uppercase">
                  <th className="p-4">PLATFORM</th>
                  <th className="p-4">PRIMARY COLLAPSE AXIS</th>
                  <th className="p-4">ACTIONABLE TAKEAWAY</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr>
                  <td className="p-4 font-bold text-sky-400">Google Gemini TTS</td>
                  <td className="p-4 text-white/80">Pharyngeal articulation pacing</td>
                  <td className="p-4 text-white/60 font-light">Excellent syntactical alignment. Prioritize training density on extreme guttural regions in Classical Arabic structures.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-emerald-400">ElevenLabs</td>
                  <td className="p-4 text-white/80">Signal-to-noise digital crackle</td>
                  <td className="p-4 text-white/60 font-light">Maintain class-leading organic filler injections; upgrade high-frequency vocoder processing to eliminate tiny audio artifacts.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-purple-400">OpenAI TTS</td>
                  <td className="p-4 text-white/80">Tonal transition latency pauses</td>
                  <td className="p-4 text-white/60 font-light">Overhaul model-side tone stabilizers for Southeast Asian tonology (Vietnamese) to eliminate robotic latency pauses between syllables.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-rose-500">Microsoft Azure</td>
                  <td className="p-4 text-white/80">Monotone legacy prosody</td>
                  <td className="p-4 text-white/60 font-light">Upgrade the older GPS-style pitch control curves on non-English locales. Stagnation occurs on neutral declaration clauses.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-editorial-orange">xAI Grok TTS</td>
                  <td className="p-4 text-white/80">Grapheme-to-Phoneme tokenizer</td>
                  <td className="p-4 text-white/60 font-light">Fix abbreviation tokenizers and spelling sequences in Japanese. Rebuild phonetic mapping systems to prevent reading "mAh" raw.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-white/5 p-6 rounded-none border border-white/10 text-xs md:text-sm text-white/60 space-y-3 leading-relaxed">
            <span className="font-bold text-white block">Conclusion: Stop Relying on English Evals</span>
            <p className="font-light">
              If your consumer product expects global adoption, testing your Text-to-Speech models exclusively on English benchmarks is a severe tactical error. 
              The future belongs to builders who approach voice generation through localized, multi-language architectures. Human listeners hear the truth instantly—your automatic evals do not protect you.
            </p>
          </div>
        </section>

      </main>

      {/* Corporate Research Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-10 px-4 text-slate-500 text-xs text-center md:text-left mt-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1.5">
            <span className="font-bold text-slate-400 block text-sm">VoiceArena Research Org</span>
            <p className="max-w-md">
              Peer-reviewed academic study publishing statistical human-rater feedback on consumer machine learning pipelines.
            </p>
          </div>

          <div className="flex gap-6 font-mono text-[11px]">
            <a href="#multilingual-leaderboard" className="hover:text-slate-300">LEADERBOARDS</a>
            <a href="#defect-explorer" className="hover:text-slate-300">DEFECT GRAPHICS</a>
            <a href="#showdown-simulator" className="hover:text-slate-300">BATTLE SIMULATOR</a>
          </div>

          <div className="text-[10px] font-mono text-slate-600">
            &copy; 2026 VOICEARENA. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}
