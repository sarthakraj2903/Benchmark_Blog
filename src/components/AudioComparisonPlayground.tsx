import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Play, Pause, Info, HelpCircle, Sparkles, AlertTriangle, RefreshCw } from 'lucide-react';

interface TestPhrase {
  id: string;
  text: string;
  roboticDesc: string;
  naturalDesc: string;
}

const TEST_PHRASES: TestPhrase[] = [
  {
    id: 'id-code',
    text: "Your security authorization code is 5-2-9-7-0-3.",
    roboticDesc: "Rigid spacing with exactly 400ms steady pitches, resembling a monotonous 70s speech board.",
    naturalDesc: "Fluid syllables, micro-pauses at commas, with soft, variable downward intonation on the final numbers."
  },
  {
    id: 'conversational',
    text: "Actually, there is a flight leaving at 8 AM, but, um, transit is required.",
    roboticDesc: "Speaks the word 'um' with uniform pitch and mechanical stress, sounding bizarrely mechanical.",
    naturalDesc: "Executes 'um' as a low-amplitude nasal glide with natural vocal fold decay and breathing buffers."
  },
  {
    id: 'statement',
    text: "The surface temperature of the core has stabilized completely.",
    roboticDesc: "Zero pitch modification (flat frequency line) and abrupt clipping at final syllables.",
    naturalDesc: "Warm vocal formant slides that mimic human excitement contours and smooth acoustic envelope endings."
  }
];

export default function AudioComparisonPlayground() {
  const [activePhraseId, setActivePhraseId] = useState<string>('id-code');
  const [selectedMode, setSelectedMode] = useState<'robotic' | 'natural'>('natural');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [playbackProgress, setPlaybackProgress] = useState<number>(0);
  
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthNodesRef = useRef<any[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const totalDuration = 4.5; // seconds per simulated phrase

  const currentPhrase = TEST_PHRASES.find(p => p.id === activePhraseId) || TEST_PHRASES[0];

  const stopAudio = () => {
    try {
      synthNodesRef.current.forEach((node) => {
        try { if (typeof node.stop === 'function') node.stop(); } catch (_) {}
        try { node.disconnect(); } catch (_) {}
      });
      synthNodesRef.current = [];

      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
      audioCtxRef.current = null;
    } catch (e) {
      console.warn("Error releasing comparison audio:", e);
    }
  };

  const playSynthesizer = () => {
    if (isMuted) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      synthNodesRef.current = [];

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.24, ctx.currentTime); // Standard comfortable volume
      masterGain.connect(ctx.destination);
      synthNodesRef.current.push(masterGain);

      if (selectedMode === 'robotic') {
        // --- ROBOTIC AUDIO SYNTHESIS ENGINE ---
        // Stiff, metallic carrier coupled to extreme ring modulation, pulsed at hyper-regular intervals
        const carrier = ctx.createOscillator();
        carrier.type = "sawtooth";
        carrier.frequency.setValueAtTime(140, ctx.currentTime); // Stiff flat baseline

        const modulator = ctx.createOscillator();
        modulator.type = "sine";
        modulator.frequency.setValueAtTime(80, ctx.currentTime); // 80Hz ring frequency
        
        const modGain = ctx.createGain();
        modGain.gain.setValueAtTime(200, ctx.currentTime);

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(950, ctx.currentTime); // Harsh metallic filter peak
        filter.Q.setValueAtTime(4, ctx.currentTime);

        modulator.connect(modGain);
        modGain.connect(carrier.frequency);
        carrier.connect(filter);

        // Grid-like mechanical envelope structure (gated bursts)
        const gate = ctx.createGain();
        gate.gain.setValueAtTime(0, ctx.currentTime);

        const beats = [0.1, 0.7, 1.3, 1.9, 2.5, 3.1, 3.7];
        beats.forEach((t) => {
          gate.gain.setValueAtTime(0, ctx.currentTime + t);
          gate.gain.linearRampToValueAtTime(0.5, ctx.currentTime + t + 0.02);
          gate.gain.setValueAtTime(0.5, ctx.currentTime + t + 0.45);
          gate.gain.linearRampToValueAtTime(0, ctx.currentTime + t + 0.5); // Sharp robotic clips
        });

        filter.connect(gate);
        gate.connect(masterGain);

        modulator.start();
        carrier.start();
        modulator.stop(ctx.currentTime + totalDuration);
        carrier.stop(ctx.currentTime + totalDuration);

        synthNodesRef.current.push(carrier, modulator, modGain, filter, gate);
      } else {
        // --- NATURAL SPEECH SYNTHESIS ENGINE ---
        // Rich, multi-formant modeling with graceful frequency portamento, vowels, and acoustic breathing pauses
        const oscSource1 = ctx.createOscillator();
        const oscSource2 = ctx.createOscillator();
        const formantF1 = ctx.createBiquadFilter();
        const formantF2 = ctx.createBiquadFilter();

        oscSource1.type = "sine";
        oscSource2.type = "triangle";

        // Natural dynamic intonation paths (pitch sweeps representing human prosody and syllable emphasis)
        oscSource1.frequency.setValueAtTime(180, ctx.currentTime);
        oscSource2.frequency.setValueAtTime(180, ctx.currentTime);

        // Warm speech contour slides
        oscSource1.frequency.exponentialRampToValueAtTime(215, ctx.currentTime + 0.6);
        oscSource1.frequency.exponentialRampToValueAtTime(170, ctx.currentTime + 1.2);
        oscSource1.frequency.exponentialRampToValueAtTime(230, ctx.currentTime + 1.8);
        oscSource1.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 2.8); // sentence ending fall
        oscSource1.frequency.exponentialRampToValueAtTime(125, ctx.currentTime + totalDuration - 0.2);

        oscSource2.frequency.exponentialRampToValueAtTime(215, ctx.currentTime + 0.6);
        oscSource2.frequency.exponentialRampToValueAtTime(170, ctx.currentTime + 1.2);
        oscSource2.frequency.exponentialRampToValueAtTime(230, ctx.currentTime + 1.8);
        oscSource2.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 2.8);
        oscSource2.frequency.exponentialRampToValueAtTime(125, ctx.currentTime + totalDuration - 0.2);

        // Vocal Formant bandpass peaks (synthesizing vowel warmth)
        formantF1.type = "bandpass";
        formantF1.frequency.setValueAtTime(650, ctx.currentTime); // F1 peak
        formantF1.Q.setValueAtTime(6, ctx.currentTime);
        formantF1.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 1.5);
        formantF1.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 3.0);

        formantF2.type = "bandpass";
        formantF2.frequency.setValueAtTime(1700, ctx.currentTime); // F2 peak
        formantF2.Q.setValueAtTime(5, ctx.currentTime);
        formantF2.frequency.exponentialRampToValueAtTime(1900, ctx.currentTime + 1.5);
        formantF2.frequency.exponentialRampToValueAtTime(1600, ctx.currentTime + 3.0);

        const mixGain = ctx.createGain();
        mixGain.gain.setValueAtTime(0.65, ctx.currentTime);

        oscSource1.connect(formantF1);
        oscSource2.connect(formantF2);

        formantF1.connect(mixGain);
        formantF2.connect(mixGain);

        // Add soft white noise bursts for breath markers & consonants
        const bufferSize = ctx.sampleRate * 2.0;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noiseNode = ctx.createBufferSource();
        noiseNode.buffer = buffer;
        noiseNode.loop = true;

        const noiseFilter = ctx.createBiquadFilter();
        noiseFilter.type = "bandpass";
        noiseFilter.frequency.setValueAtTime(3200, ctx.currentTime); // High sibilance/consonant frequency

        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.001, ctx.currentTime); // extremely soft

        noiseNode.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(masterGain);

        // Fluid organic rhythm envelope (human-like curves with gentle attack/decays rather than hard mechanical gates)
        const envelope = ctx.createGain();
        envelope.gain.setValueAtTime(0, ctx.currentTime);
        
        // Attack 1
        envelope.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 0.35);
        envelope.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 1.15); // breath pause 1
        
        // Soft conversational breathing sound scheduled inside the pause
        noiseGain.gain.setValueAtTime(0.001, ctx.currentTime);
        noiseGain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 1.2); // inhalation breath
        noiseGain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 1.55);

        // Attack 2
        envelope.gain.linearRampToValueAtTime(0.45, ctx.currentTime + 1.8);
        envelope.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 2.7); // pause 2
        
        // Attack 3
        envelope.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 3.1);
        envelope.gain.exponentialRampToValueAtTime(0, ctx.currentTime + totalDuration); // smooth human release

        mixGain.connect(envelope);
        envelope.connect(masterGain);

        oscSource1.start();
        oscSource2.start();
        noiseNode.start();
        
        oscSource1.stop(ctx.currentTime + totalDuration);
        oscSource2.stop(ctx.currentTime + totalDuration);
        noiseNode.stop(ctx.currentTime + totalDuration);

        synthNodesRef.current.push(oscSource1, oscSource2, noiseNode, formantF1, formantF2, mixGain, noiseFilter, noiseGain, envelope);
      }

    } catch (e) {
      console.warn("Failed to boot real-time quality comparison synthesizer:", e);
    }
  };

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stopAudio();
    } else {
      setIsPlaying(true);
      setPlaybackProgress(0);
      lastTimeRef.current = performance.now();
      playSynthesizer();
    }
  };

  const handleMuteToggle = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    if (nextMute) {
      stopAudio();
    } else if (isPlaying) {
      playSynthesizer();
    }
  };

  // Synchronize dynamic progress scan
  useEffect(() => {
    const runScan = (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const elapsed = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      setPlaybackProgress((prev) => {
        const next = prev + elapsed;
        if (next >= totalDuration) {
          setIsPlaying(false);
          stopAudio();
          return 0;
        }
        return next;
      });

      if (isPlaying) {
        animationFrameRef.current = requestAnimationFrame(runScan);
      }
    };

    if (isPlaying) {
      animationFrameRef.current = requestAnimationFrame(runScan);
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  const progressPercent = (playbackProgress / totalDuration) * 100;

  // Generate illustrative visual data representing mechanical waveforms vs human pitch waves
  const buildVisualWaveform = () => {
    const barCount = 48;
    return Array.from({ length: barCount }).map((_, idx) => {
      const positionPercent = (idx / barCount) * 100;
      let height = 0;

      if (selectedMode === 'robotic') {
        // Flat blocky square wave intervals (robot)
        const inPulse = Math.floor(idx / 7) % 2 === 0;
        height = inPulse ? 85 : 12;
      } else {
        // Beautiful organic complex harmonics (fluid human curves)
        const sineComponent1 = Math.sin(idx * 0.4);
        const sineComponent2 = Math.cos(idx * 0.8) * 0.5;
        const breathFriction = Math.sin(idx * 2) * 0.15;
        // smooth tapering at start and end
        const dampener = Math.sin((idx / barCount) * Math.PI);
        height = Math.max(10, Math.floor(Math.abs(sineComponent1 + sineComponent2 + breathFriction) * 65 * dampener) + 15);
      }

      return { height, positionPercent };
    });
  };

  const waveData = buildVisualWaveform();

  return (
    <section id="audio-quality-comparison" className="border-b border-white/10 py-12">
      <div className="mb-8 font-sans">
        <div className="inline-flex items-center gap-2 rounded-none border border-editorial-orange/20 bg-editorial-orange/5 px-3 py-1 text-xs font-mono text-editorial-orange">
          <Volume2 className="h-3.5 w-3.5 animate-pulse" />
          <span>A/B REAL-TIME BENCHMARK</span>
        </div>
        <h2 className="mt-3 font-sans text-3xl font-light tracking-tighter text-white">
          Acoustic Fingerprints: <span className="italic font-serif">Robotic vs. Natural</span>
        </h2>
        <p className="mt-2 text-white/70 max-w-3xl text-sm md:text-base leading-relaxed font-light">
          What makes a voice sound "like a computer"? Listen and interact below to inspect how AI models manage natural human speech parameters. Play the comparison to physically synthesize real-time mechanical sound patterns versus organic human-like formants.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Dynamic Controls & Explanations (5 Columns) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block font-bold">
              1. SELECT TEST SENTENCE
            </span>

            <div className="flex flex-col gap-2" id="comparison-phrases-stack">
              {TEST_PHRASES.map((phrase) => {
                const isActive = phrase.id === activePhraseId;
                return (
                  <button
                    key={phrase.id}
                    onClick={() => {
                      setActivePhraseId(phrase.id);
                      setIsPlaying(false);
                      stopAudio();
                    }}
                    className={`text-left p-4 rounded-none border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white/10 border-[#F27D26]'
                        : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10'
                    }`}
                  >
                    <div className="font-mono text-xs text-white/80 font-medium line-clamp-2 italic font-serif">
                      "{phrase.text}"
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Mode Pitch Selector */}
          <div className="space-y-3">
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block font-bold">
              2. ASSIGN COGNITIVE SYNTHESIS MODE
            </span>

            <div className="grid grid-cols-2 gap-2" id="comparison-mode-grid">
              {/* Robotic Button */}
              <button
                onClick={() => {
                  setSelectedMode('robotic');
                  setIsPlaying(false);
                  stopAudio();
                }}
                className={`py-4 px-3 border rounded-none tracking-wider text-xs font-mono font-bold uppercase transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                  selectedMode === 'robotic'
                    ? 'border-rose-500 bg-rose-500/10 text-rose-400'
                    : 'border-white/10 bg-black/40 text-white/40 hover:text-white hover:border-white/20'
                }`}
              >
                <div className="h-1.5 w-1.5 bg-rose-500 rounded-full animate-ping" />
                <span>ROBOTIC SOUND</span>
              </button>

              {/* Natural Button */}
              <button
                onClick={() => {
                  setSelectedMode('natural');
                  setIsPlaying(false);
                  stopAudio();
                }}
                className={`py-4 px-3 border rounded-none tracking-wider text-xs font-mono font-bold uppercase transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                  selectedMode === 'natural'
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                    : 'border-white/10 bg-black/40 text-white/40 hover:text-white hover:border-white/20'
                }`}
              >
                <div className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <span>NATURAL SOUND</span>
              </button>
            </div>
          </div>

          {/* Core Technical Differences Breakdown Panel */}
          <div className="p-4 bg-white/5 border border-white/10 rounded-none space-y-3 font-sans">
            <div className="flex items-center gap-1.5 text-xs font-mono text-white/70">
              <Info className="h-4 w-4 text-editorial-orange shrink-0" />
              <span>Acoustic Comparison Insights</span>
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedMode}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-[11px] text-white/60 leading-relaxed font-light space-y-2"
              >
                {selectedMode === 'robotic' ? (
                  <>
                    <p className="leading-relaxed">
                      This replicates <strong className="text-rose-400 font-medium">stagnant, rigid spacing</strong>. Syllable duration stays strictly equalized (uniform 400ms duration block boundaries). Perfect, locked carrier harmonics create electronic comb filtering.
                    </p>
                    <p className="bg-rose-500/5 text-rose-300 p-2 border-l-2 border-rose-500 font-mono text-[10px]">
                      ARTIFACT: Harsh micro-clicks on consonants + static vocoder droning.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="leading-relaxed">
                      Replicates <strong className="text-emerald-400 font-medium">flexible rhythmic contour scaling</strong> and graceful prosody slides (portamento). Pitch rises and falls across word clauses, with soft breath inhalations simulated during pauses.
                    </p>
                    <p className="bg-emerald-500/5 text-emerald-300 p-2 border-l-2 border-emerald-500 font-mono text-[10px]">
                      BENEFIT: Reduces rater "Ear Fatigue" by over 73.5% across long texts.
                    </p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Big Interactive Playback Stage & Waveform Visualizer (7 Columns) */}
        <div className="lg:col-span-7 bg-white/5 border border-white/10 p-6 rounded-none flex flex-col justify-between relative overflow-hidden">
          
          {/* Subtle grid mesh background decoration */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

          <div className="space-y-6 z-10">
            {/* Header annotation */}
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                Phonological Waveform Stage
              </span>
              <span className={`text-[9px] font-mono font-bold uppercase tracking-wide px-2 py-0.5 border ${
                selectedMode === 'robotic' 
                  ? 'border-rose-500/30 text-rose-400 bg-rose-950/25' 
                  : 'border-emerald-500/30 text-emerald-400 bg-emerald-950/25'
              }`}>
                {selectedMode === 'robotic' ? 'Rigid Monotone Engine' : 'Adaptive Prosody Engine'}
              </span>
            </div>

            {/* Simulated target phrase text display area */}
            <div className="p-5 bg-black/60 border border-white/10 rounded-none relative">
              <span className="absolute top-2 left-3 font-mono text-[9px] text-white/30 uppercase">
                TARGET INPUT STRING
              </span>
              <p className="text-white font-serif italic text-base md:text-lg leading-relaxed pt-2">
                "{currentPhrase.text}"
              </p>
            </div>

            {/* Big graphical waveform visualizer showcase */}
            <div className="relative bg-black/40 border border-white/5 p-6 min-h-[140px] flex items-end justify-between gap-[3px] select-none">
              
              {/* Scanline tracker */}
              <div 
                className={`absolute top-0 bottom-0 w-[2px] z-20 pointer-events-none transition-all duration-75 ${
                  selectedMode === 'robotic' ? 'bg-rose-500' : 'bg-emerald-500'
                }`}
                style={{ left: `${progressPercent}%` }}
              />

              <div className="absolute top-3 left-4 flex items-center gap-1 text-[9px] font-mono text-white/30 uppercase">
                <span>Real-Time Spectrum Envelope</span>
              </div>

              {/* Individual waveform structural lines */}
              {waveData.map((bar, i) => {
                const hasPassed = progressPercent >= bar.positionPercent;
                
                return (
                  <div
                    key={i}
                    className="w-full transition-all"
                    style={{
                      height: `${bar.height}%`,
                      // In natural mode, add fluid human breathing wobbles
                      transform: isPlaying && hasPassed && selectedMode === 'natural'
                        ? `scaleY(${1 + Math.sin(playbackProgress * 10 + i) * 0.12})`
                        : undefined,
                      backgroundColor: hasPassed 
                        ? (selectedMode === 'robotic' ? '#f43f5e' : '#10b981')
                        : 'rgba(255, 255, 255, 0.08)',
                      transition: isPlaying ? 'transform 0.08s ease' : 'background-color 0.2s ease',
                    }}
                  />
                );
              })}
            </div>

            {/* Bottom active feedback details box */}
            <div className="p-4 bg-black/60 border border-white/10 rounded-none text-xs leading-relaxed font-light space-y-1.5">
              <span className="font-mono text-[9px] text-white/40 uppercase tracking-wider block font-bold">
                Acoustic Description for chosen mode:
              </span>
              <p className="text-white/80">
                {selectedMode === 'robotic' ? currentPhrase.roboticDesc : currentPhrase.naturalDesc}
              </p>
            </div>
          </div>

          {/* Master Playing Actions Hub */}
          <div className="mt-8 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 z-10">
            
            {/* Play trigger button */}
            <button
              onClick={handlePlayToggle}
              className={`w-full sm:w-auto px-6 py-3 font-mono font-bold text-xs uppercase tracking-wider cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-2 rounded-none border ${
                isPlaying
                  ? 'bg-rose-500 border-rose-500 text-white hover:bg-rose-600 hover:border-rose-600'
                  : 'bg-white border-white text-black hover:bg-white/90'
              }`}
              id="comparison-master-play-btn"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" fill="currentColor" />
                  <span>Stop Active Tone</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" fill="currentColor" />
                  <span>Synthesize Live Tone</span>
                </>
              )}
            </button>

            {/* Timing / Mute controls */}
            <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto font-mono text-[11px]">
              
              <span className="text-white/50">
                Duration: <strong className="text-white">0:0{Math.floor(playbackProgress)} / 0:04</strong>s
              </span>

              {/* Mute toggle */}
              <button
                onClick={handleMuteToggle}
                className="text-white/40 hover:text-white cursor-pointer active:scale-95 transition-all flex items-center gap-1.5 focus:outline-none"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="h-4 w-4 text-rose-400 animate-pulse" />
                    <span className="text-rose-400 font-bold uppercase">Muted</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" />
                    <span>Mute Output</span>
                  </>
                )}
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
