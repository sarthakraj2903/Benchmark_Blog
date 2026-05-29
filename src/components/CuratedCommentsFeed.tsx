import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, MessageSquare, AlertCircle, Sparkles, HelpCircle, CheckCircle, Flame } from 'lucide-react';
import { CURATED_BLOG_COMMENTS, MODELS } from '../data';
import MockAudioPlayer from './MockAudioPlayer';
import { BlogCuratedComment, ModelId, LanguageId } from '../types';

export default function CuratedCommentsFeed() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedModel, setSelectedModel] = useState<string>('all');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');

  // Categories metadata
  const categories = [
    { id: 'all', label: 'All Reviews', icon: MessageSquare, color: 'border-white/20 text-white' },
    { id: 'hallucination', label: 'Hallucinations & Codes', icon: AlertCircle, color: 'border-red-500/30 text-red-400 bg-red-950/25' },
    { id: 'mispronunciation', label: 'Japanese Pronunciation', icon: Flame, color: 'border-amber-500/30 text-amber-400 bg-amber-950/25' },
    { id: 'robotic', label: 'Robotic Cadence & Rhythm', icon: HelpCircle, color: 'border-rose-500/30 text-rose-400 bg-rose-950/25' },
    { id: 'filler', label: 'Vietnamese Fillers', icon: Filter, color: 'border-fuchsia-500/30 text-fuchsia-400 bg-fuchsia-950/25' },
    { id: 'positive', label: 'Gemini Positives', icon: CheckCircle, color: 'border-sky-500/30 text-sky-400 bg-sky-950/25' },
  ];

  // Distinct lang and models for quick selector dropdowns
  const availableLanguages = useMemo(() => {
    const langs = new Map<LanguageId, { label: string; flag: string }>();
    CURATED_BLOG_COMMENTS.forEach(c => {
      langs.set(c.languageId, { label: c.languageLabel, flag: c.flag });
    });
    return Array.from(langs.entries());
  }, []);

  const availableModels = useMemo(() => {
    const modelIds = new Set<ModelId>();
    CURATED_BLOG_COMMENTS.forEach(c => modelIds.add(c.modelId));
    return Array.from(modelIds);
  }, []);

  // Filter computation
  const filteredComments = useMemo(() => {
    return CURATED_BLOG_COMMENTS.filter((comment) => {
      // 1. Category check
      if (activeCategory !== 'all' && comment.category !== activeCategory) {
        return false;
      }
      // 2. Model check
      if (selectedModel !== 'all' && comment.modelId !== selectedModel) {
        return false;
      }
      // 3. Language check
      if (selectedLanguage !== 'all' && comment.languageId !== selectedLanguage) {
        return false;
      }
      // 4. Search term check (quote, translation, scenario, model name, language name)
      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase();
        const quoteText = (comment.quote || '').toLowerCase();
        const translationText = (comment.quoteTranslation || '').toLowerCase();
        const scenarioText = (comment.scenario || '').toLowerCase();
        const modelName = (MODELS[comment.modelId]?.name || '').toLowerCase();
        const langLabel = (comment.languageLabel || '').toLowerCase();

        if (
          !quoteText.includes(query) &&
          !translationText.includes(query) &&
          !scenarioText.includes(query) &&
          !modelName.includes(query) &&
          !langLabel.includes(query)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [activeCategory, searchTerm, selectedModel, selectedLanguage]);

  // Reset filters
  const resetFilters = () => {
    setActiveCategory('all');
    setSearchTerm('');
    setSelectedModel('all');
    setSelectedLanguage('all');
  };

  return (
    <section id="curated-human-comments" className="space-y-8 py-4 font-sans">
      
      {/* Visual Header */}
      <div className="border-b border-white/10 pb-4">
        <span className="text-editorial-orange font-mono text-[10px] font-bold tracking-[0.25em] uppercase block mb-1">
          Finding 06 / Raw Qualitative Feed
        </span>
        <h2 className="text-3xl font-sans font-light tracking-tight text-white mb-2">
          Curated Human Comments <span className="italic font-serif font-normal text-white/50">&amp; Annotator Notes</span>
        </h2>
        <p className="text-xs md:text-sm text-white/60 leading-relaxed max-w-3xl font-light">
          We extracted and categorized key human-rater comments from the 35,801 qualitative annotations. Use the controls below to search by language, target scenario, platform model, or specific failure classes. Play each comment's card to hear the simulated auditory feedback representing rater descriptions.
        </p>
      </div>

      {/* Control Panel: Grid Layout */}
      <div className="bg-white/5 border border-white/10 p-4 md:p-6 space-y-4">
        
        {/* Row 1: Search and Dropdowns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3" id="comments-search-row">
          
          {/* Quick Search */}
          <div className="relative md:col-span-6">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="h-4 w-4 text-white/30" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search comments (e.g., 'Artemis', 'ừm', 'wrong number')..."
              className="w-full bg-black/40 text-xs md:text-sm border border-white/10 p-2.5 pl-9 text-white focus:outline-none focus:border-editorial-orange rounded-none placeholder:text-white/30"
              id="comments-search-box"
            />
          </div>

          {/* Model Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full bg-black border border-white/10 p-2.5 text-xs md:text-sm text-white/70 focus:outline-none focus:border-editorial-orange rounded-none cursor-pointer"
              id="comments-model-filter"
            >
              <option value="all">All Models</option>
              {availableModels.map((modelId) => (
                <option key={modelId} value={modelId}>
                  {MODELS[modelId]?.name || modelId}
                </option>
              ))}
            </select>
          </div>

          {/* Language Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="w-full bg-black border border-white/10 p-2.5 text-xs md:text-sm text-white/70 focus:outline-none focus:border-editorial-orange rounded-none cursor-pointer"
              id="comments-lang-filter"
            >
              <option value="all">All Languages</option>
              {availableLanguages.map(([id, info]) => (
                <option key={id} value={id}>
                  {info.flag} {info.label}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Row 2: Category Filters */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5" id="comments-categories-chips">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            const isSelected = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 border text-[10px] md:text-xs font-mono uppercase tracking-wider rounded-none cursor-pointer transition-all ${
                  isSelected
                    ? 'border-editorial-orange bg-editorial-orange text-black font-semibold'
                    : 'border-white/15 bg-white/5 text-white/60 hover:text-white hover:border-white/25 hover:bg-white/10'
                }`}
              >
                <IconComponent className="h-3.5 w-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Counts & Clear Trigger */}
        <div className="flex justify-between items-center text-[10px] font-mono text-white/40 pt-1">
          <span>
            SHOWING <strong className="text-white">{filteredComments.length}</strong> OF <strong className="text-white">{CURATED_BLOG_COMMENTS.length}</strong> DISCOVERED HUMAN ANNOTATIONS
          </span>
          {(activeCategory !== 'all' || searchTerm !== '' || selectedModel !== 'all' || selectedLanguage !== 'all') && (
            <button
              onClick={resetFilters}
              className="text-editorial-orange hover:underline cursor-pointer font-bold focus:outline-none"
            >
              RESET ALL FILTERS
            </button>
          )}
        </div>

      </div>

      {/* Grid: Feedback Cards */}
      {filteredComments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="curated-comments-list-grid">
          <AnimatePresence mode="popLayout">
            {filteredComments.map((comment, index) => {
              const model = MODELS[comment.modelId];
              const isPositive = comment.sentiment === 'positive';

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2, delay: Math.min(index * 0.03, 0.3) }}
                  key={`${comment.modelId}-${comment.languageId}-${comment.category}-${index}`}
                  className="bg-black/60 border border-white/10 hover:border-white/20 p-5 rounded-none flex flex-col justify-between transition-all group relative overflow-hidden"
                >
                  {/* Subtle Sentiment Colored Border Strip */}
                  <div 
                    className={`absolute left-0 top-0 bottom-0 w-1 ${
                      isPositive ? 'bg-sky-500' : 'bg-[#F27D26]'
                    }`} 
                  />

                  {/* Top Attributes */}
                  <div className="pl-2 space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span 
                          className="text-xs font-mono font-bold uppercase tracking-wider"
                          style={{ color: model?.color || '#ffffff' }}
                        >
                          {model?.name || comment.modelId}
                        </span>
                        <span className="text-[9px] font-mono text-white/30 uppercase bg-white/5 border border-white/10 px-1.5 py-0.5">
                          {model?.creator || 'TTS'}
                        </span>
                      </div>
                      
                      {/* Flag Indicator */}
                      <span className="text-xs font-mono text-white/60 bg-white/5 border border-white/10 px-2 py-0.5 shrink-0">
                        {comment.flag} {comment.languageLabel.split(' ')[0]}
                      </span>
                    </div>

                    {/* Metadata Context Scenario */}
                    <div className="flex items-center gap-1 text-[10px] font-mono text-white/40 uppercase">
                      <span className="text-white/65 font-bold">Scenario:</span>
                      <span className="truncate">{comment.scenario}</span>
                    </div>

                    {/* Main Quote Box */}
                    <div className="space-y-2 py-1">
                      <p className="text-white/90 text-sm md:text-base leading-relaxed italic font-serif">
                        "{comment.quote}"
                      </p>
                      
                      {/* Optional English translation */}
                      {comment.quoteTranslation && (
                        <div className="text-xs font-mono text-white/50 bg-white/5 border-l border-white/15 p-2 italic leading-relaxed">
                          <span className="text-[10px] uppercase text-white/30 font-bold block not-italic mb-0.5">
                            English Translation:
                          </span>
                          "{comment.quoteTranslation}"
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Embedded Custom Simulated Player */}
                  <div className="pl-2 mt-4 pt-4 border-t border-white/10">
                    <MockAudioPlayer
                      modelId={comment.modelId}
                      languageId={comment.languageId}
                      defectTag={comment.category}
                      quoteText={comment.quote}
                      sentiment={comment.sentiment}
                    />
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div className="bg-white/5 border border-white/10 p-12 text-center text-sm text-white/40 space-y-3 font-sans">
          <span className="block text-3xl">📭</span>
          <p className="font-light">
            No matching human comments found. Try selecting "All Reviews", shortening your search keywords, or relaxing model and language filters.
          </p>
          <button
            onClick={resetFilters}
            className="text-[#F27D26] hover:underline text-xs font-mono font-bold uppercase tracking-wider cursor-pointer"
          >
            CLEAR ACTIVE FILTERS
          </button>
        </div>
      )}

      {/* Insight highlights row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="human-corpus-insights-bento">
        
        <div className="bg-editorial-orange/5 border border-editorial-orange/15 p-5 rounded-none space-y-2">
          <span className="font-mono text-[9px] text-editorial-orange uppercase tracking-wider block font-bold">
            Insight 01 / Hallucination Severity
          </span>
          <p className="text-xs text-white/80 leading-relaxed font-light">
            Model hallucinations are not confined to text. TTS engines frequently inject extra content, mangle account characters, or synthesize "phantom" digits mid-flight (e.g. converting <em>"7766"</em> to <em>"76666"</em>).
          </p>
        </div>

        <div className="bg-rose-500/5 border border-rose-500/15 p-5 rounded-none space-y-2">
          <span className="font-mono text-[9px] text-rose-400 uppercase tracking-wider block font-bold">
            Insight 02 / Phonetic Collapse
          </span>
          <p className="text-xs text-white/80 leading-relaxed font-light">
            Japanese Kanji represent extreme cognitive hurdles for non-native TTS tokenizers. Traditional compounds like <strong>平等</strong> are read as incorrect phonemes (<em>"heitou"</em> instead of <em>"byoudou"</em>), creating catastrophic context failure.
          </p>
        </div>

        <div className="bg-fuchsia-500/5 border border-fuchsia-500/15 p-5 rounded-none space-y-2">
          <span className="font-mono text-[9px] text-fuchsia-400 uppercase tracking-wider block font-bold">
            Insight 03 / Filler Gaps
          </span>
          <p className="text-xs text-white/80 leading-relaxed font-light">
            Conversational markers like Vietnamese <strong>ừm</strong> or <strong>ờ</strong> act as speech delimiters. Rather than handling them natively with brief silent pause loops, models either read them as literal text blocks or exhibit micro-jitters.
          </p>
        </div>

      </div>

    </section>
  );
}
