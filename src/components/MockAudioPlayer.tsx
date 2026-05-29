import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, AlertOctagon } from 'lucide-react';
import { motion } from 'motion/react';
import { ModelId } from '../types';

interface MockAudioPlayerProps {
  modelId: ModelId;
  languageId: string;
  defectTag: 'robotic' | 'mispronunciation' | string;
  quoteText: string;
  sentiment?: 'positive' | 'negative';
}

// Fixed waveform heights for realistic visual phonetics (24 bars)
const WAVEFORM_HEIGHTS = [
  30, 45, 60, 25, 15, 70, 85, 40, 10, 5, 95, 75, 40, 90, 20, 10, 50, 65, 30, 20, 80, 55, 35, 15
];

export default function MockAudioPlayer({ modelId, languageId, defectTag, quoteText, sentiment }: MockAudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const duration = 4.0; // 4 seconds simulated clips

  // Refs for tracking animation & Web Audio API sources
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthNodesRef = useRef<any[]>([]);

  // Configure simulated audio descriptions based on the specific collapse
  const getAudioDescription = () => {
    if (sentiment === 'positive' || (modelId === 'gemini' && defectTag !== 'mispronunciation')) {
      return {
        label: "Resonant Native Synthesis",
        details: "Smooth, organic voice synthesis with warm resonance, correct pitch accents, and natural phrasing on non-English text.",
        synthType: "pristine-harmonic"
      };
    }
    if (modelId === 'grok') {
      return {
        label: "Abbreviation Tokenizer Crash",
        details: "Lacking context, Grok reads codes or 'mAh' as letter-by-letter spelling bursts or introduces major hallucinations.",
        synthType: "spelling-glitch"
      };
    }
    if (modelId === 'azure') {
      return {
        label: "Legacy GPS Monotone",
        details: "Older prosody pitch curves that sound highly robotic and flat, or introduce severe pronunciation collapsing in Japanese.",
        synthType: "flat-monotone"
      };
    }
    if (modelId === 'openai') {
      return {
        label: "Tonal Transition Jitter",
        details: "Vietnamese 6-tone stability lags, inserting micro-periods of silence or sounding heavily robotic on Portuguese.",
        synthType: "tonal-jitter"
      };
    }
    if (modelId === 'cartesia') {
      return {
        label: "Colloquial Pitch Distortion",
        details: "Frequent phonetic slippages on traditional Japanese/Vietnamese words with sudden jagged pitch accents.",
        synthType: "accent-disruption"
      };
    }
    if (modelId === 'minimax') {
      return {
        label: "Conversational Filler Spillover",
        details: "Lacks silent filter checks; reads conversational fillers like ('ừm', 'ờ') robotically out loud instead of integrating them.",
        synthType: "filler-leakage"
      };
    }
    // Fallbacks
    return {
      label: defectTag === 'robotic' ? "Generic Robotic Cadence" : "Phonetic Pronunciation Gap",
      details: "Synthesized audio simulation of native rater complaints and phonetic collapses.",
      synthType: "default"
    };
  };

  const audioMeta = getAudioDescription();

  // Web Audio Synthesizer: physically generates high-fidelity, illustrative audio feedback of the defect
  const startSynthesizer = () => {
    if (isMuted) return;

    try {
      // Initialize or resume AudioContext
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;
      synthNodesRef.current = [];

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.22, ctx.currentTime); // Safe but clearly audible volume
      masterGain.connect(ctx.destination);
      synthNodesRef.current.push(masterGain);

      const type = audioMeta.synthType;

      if (type === "pristine-harmonic") {
        // Soft, melodic organic modulation resembling pristine high fidelity wave synthesis
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const delay = ctx.createDelay();
        const feedback = ctx.createGain();

        osc1.type = "sine";
        osc1.frequency.setValueAtTime(320, ctx.currentTime);
        // Gentle pleasant pitch drift (vibrato) for organic warmth
        osc1.frequency.exponentialRampToValueAtTime(340, ctx.currentTime + 1.2);
        osc1.frequency.exponentialRampToValueAtTime(310, ctx.currentTime + 2.5);
        osc1.frequency.exponentialRampToValueAtTime(330, ctx.currentTime + 3.8);

        osc2.type = "sine";
        osc2.frequency.setValueAtTime(480, ctx.currentTime); // Perfect fifth harmony
        osc2.frequency.exponentialRampToValueAtTime(510, ctx.currentTime + 1.2);
        osc2.frequency.exponentialRampToValueAtTime(465, ctx.currentTime + 2.5);
        osc2.frequency.exponentialRampToValueAtTime(495, ctx.currentTime + 3.8);

        // Low pass filter for warm voice-like envelope
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(450, ctx.currentTime);

        osc1.connect(lp);
        osc2.connect(lp);
        lp.connect(masterGain);

        masterGain.gain.setValueAtTime(0, ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.38, ctx.currentTime + 0.15); // pleasant fade-in
        masterGain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + 3.0);
        masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);

        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + duration);
        osc2.stop(ctx.currentTime + duration);

        synthNodesRef.current.push(osc1, osc2, lp);
      } else if (type === "accent-disruption") {
        // Dissonant sharp triangles jumping around to represent horrible non-native flat tones
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(293, ctx.currentTime); // D4
        
        // Jagged tone spikes representing bad accent spikes
        for (let t = 0.5; t < duration; t += 0.6) {
          osc.frequency.setValueAtTime(293 + (Math.sin(t) * 140), ctx.currentTime + t);
        }

        const lp = ctx.createBiquadFilter();
        lp.type = "peaking";
        lp.frequency.setValueAtTime(1200, ctx.currentTime);
        lp.Q.setValueAtTime(12, ctx.currentTime);

        osc.connect(lp);
        lp.connect(masterGain);

        masterGain.gain.setValueAtTime(0, ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.05);
        masterGain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 2.0);
        masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);

        osc.start();
        osc.stop(ctx.currentTime + duration);

        synthNodesRef.current.push(osc, lp);
      } else if (type === "filler-leakage") {
        // Simulates reading "ùm/ờ" aloud robotically as harsh square waves
        const carrier = ctx.createOscillator();
        carrier.type = "sine";
        carrier.frequency.setValueAtTime(220, ctx.currentTime); // standard reading carrier

        const fillerOsc = ctx.createOscillator();
        fillerOsc.type = "sawtooth";
        fillerOsc.frequency.setValueAtTime(110, ctx.currentTime); // very low hum representing mechanical grunt for filler

        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(180, ctx.currentTime); // low hum filter

        fillerOsc.connect(lp);

        const switcher = ctx.createGain();
        switcher.gain.setValueAtTime(0.15, ctx.currentTime);

        // Schedule robot grunt fillers
        const gruntTimes = [1.2, 2.8];
        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(1, ctx.currentTime);

        gruntTimes.forEach((t) => {
          // lower normal carrier volume down, push grunt filler hum up
          gainNode.gain.setValueAtTime(1, ctx.currentTime + t - 0.1);
          gainNode.gain.linearRampToValueAtTime(0.1, ctx.currentTime + t);
          gainNode.gain.linearRampToValueAtTime(1, ctx.currentTime + t + 0.5);

          switcher.gain.setValueAtTime(0, ctx.currentTime + t - 0.1);
          switcher.gain.setValueAtTime(0.24, ctx.currentTime + t);
          switcher.gain.setValueAtTime(0, ctx.currentTime + t + 0.55);
        });

        carrier.connect(gainNode);
        gainNode.connect(masterGain);

        lp.connect(switcher);
        switcher.connect(masterGain);

        masterGain.gain.setValueAtTime(0, ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.1);
        masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);

        carrier.start();
        fillerOsc.start();
        carrier.stop(ctx.currentTime + duration);
        fillerOsc.stop(ctx.currentTime + duration);

        synthNodesRef.current.push(carrier, fillerOsc, lp, switcher, gainNode);
      } else if (type === "spelling-glitch") {
        // Choppy spelling burst simulation: letter spelling intervals
        // We schedule several quick, mechanical square wave beep bursts to represent "m - A - h"
        for (let i = 0; i < 4; i++) {
          const osc = ctx.createOscillator();
          const pGain = ctx.createGain();
          
          osc.type = "square";
          osc.frequency.setValueAtTime(380 + (i * 120), ctx.currentTime + i * 0.9); // rising arbitrary spelled peaks
          
          // Mechanical envelope
          pGain.gain.setValueAtTime(0, ctx.currentTime);
          pGain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + i * 0.9 + 0.05);
          pGain.gain.linearRampToValueAtTime(0, ctx.currentTime + i * 0.9 + 0.4);
          
          osc.connect(pGain);
          pGain.connect(masterGain);
          
          osc.start(ctx.currentTime + i * 0.9);
          osc.stop(ctx.currentTime + i * 0.9 + 0.5);
          
          synthNodesRef.current.push(osc, pGain);
        }
      } else if (type === "flat-monotone") {
        // Flat carrier drone with zero accent modulation (resembling legacy Microsoft engine prosody)
        const carrier = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();

        carrier.type = "sawtooth";
        carrier.frequency.setValueAtTime(260, ctx.currentTime); // perfectly stiff constant 260Hz drone (C4)

        // Low frequency hum to represent legacy electronic vocoder hum
        lfo.type = "sine";
        lfo.frequency.setValueAtTime(45, ctx.currentTime); // 45hz buzz
        lfoGain.gain.setValueAtTime(8, ctx.currentTime);

        // Filter to make it sound muffled and old
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(750, ctx.currentTime);

        lfo.connect(lfoGain);
        lfoGain.connect(carrier.frequency); // Modulate carrier to create digital robotic vibration
        carrier.connect(filter);
        filter.connect(masterGain);

        // Envelope: sudden robot launch and fade out
        masterGain.gain.setValueAtTime(0, ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.1);
        masterGain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 2.0);
        masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);

        lfo.start();
        carrier.start();
        lfo.stop(ctx.currentTime + duration);
        carrier.stop(ctx.currentTime + duration);

        synthNodesRef.current.push(carrier, lfo, lfoGain, filter);
      } else if (type === "tonal-jitter") {
        // Tonal oscillation transitions (Vietnamese) showing unstable pitches and periodic silence gaps
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        
        // Pitch jumping around representing Vietnamese microtones but with harsh digital pauses
        osc.frequency.setValueAtTime(320, ctx.currentTime); // standard
        osc.frequency.setValueAtTime(180, ctx.currentTime + 0.8); // heavy drop tone
        // Pause 1
        osc.frequency.setValueAtTime(400, ctx.currentTime + 1.6); // high rising tone
        // Pause 2
        osc.frequency.setValueAtTime(280, ctx.currentTime + 2.8); // flat

        // Choppy step volume gates to represent Tone Transition Latency silence pauses
        const gate = ctx.createGain();
        gate.gain.setValueAtTime(1, ctx.currentTime);
        gate.gain.setValueAtTime(0, ctx.currentTime + 0.7);  // Sudden drop to silence
        gate.gain.setValueAtTime(1, ctx.currentTime + 1.0);  // Recover
        gate.gain.setValueAtTime(0, ctx.currentTime + 1.5);  // Sudden drop to silence
        gate.gain.setValueAtTime(1, ctx.currentTime + 1.8);  // Recover
        gate.gain.setValueAtTime(0, ctx.currentTime + 2.6);  // Sudden drop to silence
        gate.gain.setValueAtTime(1, ctx.currentTime + 2.9);  // Recover

        osc.connect(gate);
        gate.connect(masterGain);

        masterGain.gain.setValueAtTime(0, ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.20, ctx.currentTime + 0.05);
        masterGain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 3.0);
        masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);

        osc.start();
        osc.stop(ctx.currentTime + duration);

        synthNodesRef.current.push(osc, gate);
      } else {
        // General static/robotic beep code
        const base = ctx.createOscillator();
        base.type = "sine";
        base.frequency.setValueAtTime(440, ctx.currentTime);
        
        // Add electronic noise
        const noiseGen = ctx.createOscillator();
        noiseGen.type = "sawtooth";
        noiseGen.frequency.setValueAtTime(90, ctx.currentTime);
        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(10, ctx.currentTime);

        noiseGen.connect(noiseGain);
        noiseGain.connect(base.frequency);

        base.connect(masterGain);

        masterGain.gain.setValueAtTime(0, ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.1);
        masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);

        noiseGen.start();
        base.start();
        noiseGen.stop(ctx.currentTime + duration);
        base.stop(ctx.currentTime + duration);

        synthNodesRef.current.push(base, noiseGen, noiseGain);
      }
    } catch (e) {
      console.warn("Failed to start speech defect synthesizer:", e);
    }
  };

  const stopSynthesizer = () => {
    try {
      // Disconnect and stop all nodes
      synthNodesRef.current.forEach((node) => {
        try {
          if (typeof node.stop === 'function') {
            node.stop();
          }
        } catch (_) {}
        try {
          node.disconnect();
        } catch (_) {}
      });
      synthNodesRef.current = [];

      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
      audioCtxRef.current = null;
    } catch (e) {
      console.warn("Error cleaning up synthesizer:", e);
    }
  };

  // Handle Play toggle
  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stopSynthesizer();
    } else {
      setIsPlaying(true);
      setCurrentTime(0);
      lastTimeRef.current = performance.now();
      startSynthesizer();
    }
  };

  // Mute handler (stops audio context, updates visual state)
  const handleMuteToggle = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (nextMuted) {
      stopSynthesizer();
    } else if (isPlaying) {
      startSynthesizer();
    }
  };

  // Frame animation loop
  useEffect(() => {
    const updateProgress = (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const elapsed = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      setCurrentTime((prev) => {
        const next = prev + elapsed;
        if (next >= duration) {
          setIsPlaying(false);
          stopSynthesizer();
          return 0;
        }
        return next;
      });

      if (isPlaying) {
        animationFrameRef.current = requestAnimationFrame(updateProgress);
      }
    };

    if (isPlaying) {
      animationFrameRef.current = requestAnimationFrame(updateProgress);
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      lastTimeRef.current = 0;
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying]);

  // Clean up synthesizer on unmount
  useEffect(() => {
    return () => {
      stopSynthesizer();
    };
  }, []);

  const progressPercent = (currentTime / duration) * 100;

  return (
    <div className="mt-4 bg-black/45 hover:bg-black/85 border border-white/5 hover:border-white/15 p-3.5 transition-all text-left space-y-3 font-sans relative group-hover:border-white/15">
      {/* Simulation Header */}
      <div className="flex justify-between items-center text-[10px] font-mono tracking-wider">
        <span className="text-[#F27D26] font-bold flex items-center gap-1">
          <AlertOctagon className="h-3 w-3 shrink-0" />
          SIMULATED ERROR SIGNAL
        </span>
        <span className="text-white/40 font-mono">
          {audioMeta.label}
        </span>
      </div>

      <p className="text-[11px] text-white/50 leading-relaxed font-light mt-0.5">
        {audioMeta.details}
      </p>

      {/* Main player controls and waveform slider */}
      <div className="flex items-center gap-4 py-1" id={`player-box-${modelId}-${languageId}`}>
        {/* Play/Pause Button */}
        <button
          onClick={handlePlayToggle}
          className={`h-9 w-9 shrink-0 flex items-center justify-center rounded-none border text-black font-semibold cursor-pointer transition-all hover:scale-105 active:scale-95 ${
            isPlaying 
              ? 'bg-[#F27D26] border-[#F27D26] text-black hover:bg-white hover:border-white' 
              : 'bg-white border-white hover:bg-white/90 hover:border-white/90'
          }`}
          aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 stroke-[3px]" fill="currentColor" />
          ) : (
            <Play className="h-4 w-4 stroke-[3px] ml-0.5" fill="currentColor" />
          )}
        </button>

        {/* Waveform Visualization Grid */}
        <div className="flex-1 h-12 flex items-center justify-between gap-[2px] relative overflow-hidden select-none select-none">
          {/* Visual Progress Scanline */}
          <div 
            className="absolute top-0 bottom-0 w-[1.5px] bg-[#F27D26] z-10 opacity-70 pointer-events-none transition-all duration-75"
            style={{ left: `${progressPercent}%` }}
          />

          {WAVEFORM_HEIGHTS.map((height, i) => {
            const barProgress = (i / WAVEFORM_HEIGHTS.length) * 100;
            const hasPassed = progressPercent >= barProgress;
            
            // Subtle animated wobble on active bars
            const activeWaveDuration = 0.4 + (i % 3) * 0.15;
            
            return (
              <div
                key={i}
                className="w-full transition-all rounded-none"
                style={{
                  height: `${height}%`,
                  // If playing and passed scanline, bounce height slightly to represent vocal frequency oscillations
                  transform: isPlaying && hasPassed 
                    ? `scaleY(${1 + Math.sin(currentTime * 12 + i) * 0.15})` 
                    : undefined,
                  backgroundColor: hasPassed 
                    ? '#F27D26' // Editorial highlight orange
                    : 'rgba(255, 255, 255, 0.15)', // Empty wave gray
                  transition: isPlaying ? 'transform 0.08s ease-out' : 'background-color 0.2s ease',
                }}
              />
            );
          })}
        </div>

        {/* Audio settings & timing columns */}
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <span className="font-mono text-xs text-white font-medium select-none tracking-tighter">
            0:0{Math.floor(currentTime)} / 0:04
          </span>
          
          {/* Mute controller toggle */}
          <button
            onClick={handleMuteToggle}
            className="text-white/45 hover:text-white cursor-pointer active:scale-95 transition-all"
            title={isMuted ? "Unmute simulated sound output" : "Mute simulated sound output"}
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-rose-400" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
