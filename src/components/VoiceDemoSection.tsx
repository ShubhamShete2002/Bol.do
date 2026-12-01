import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Mic, MicOff, RotateCcw, Send } from 'lucide-react';
import {
  DEMO_SCENARIOS,
  DemoPromptScenario,
  matchSpokenQuery,
} from '../config/siteConfig';

type DemoPhase = 'idle' | 'mic-listening' | 'prompt-listening' | 'processing' | 'responded';

interface ConversationTurn {
  id: string;
  userText: string;
  assistantText: string;
  serviceLabel?: string;
  detailLabel?: string;
  detailValue?: string;
}

interface VoiceDemoSectionProps {
  externalTrigger?: { scenarioId: string; nonce: number } | null;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

const WAVEFORM_BARS = [16, 28, 42, 24, 52, 34, 46, 22, 38, 26, 48, 30, 20];

export function VoiceDemoSection({ externalTrigger }: VoiceDemoSectionProps) {
  const [phase, setPhase] = useState<DemoPhase>('idle');
  const [liveTranscript, setLiveTranscript] = useState('');
  const [activeScenario, setActiveScenario] = useState<DemoPromptScenario | null>(null);
  const [turns, setTurns] = useState<ConversationTurn[]>([]);
  const [followUpAnswered, setFollowUpAnswered] = useState(false);
  const [micNotice, setMicNotice] = useState<string | null>(null);
  const [showTextFallback, setShowTextFallback] = useState(false);
  const [typedQuery, setTypedQuery] = useState('');

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const stopSpeechRecognition = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors if already ended
      }
      recognitionRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
      stopSpeechRecognition();
    };
  }, [clearTimers, stopSpeechRecognition]);

  const runSimulatedPrompt = useCallback(
    (scenario: DemoPromptScenario) => {
      clearTimers();
      stopSpeechRecognition();
      setMicNotice(null);
      setActiveScenario(scenario);
      setFollowUpAnswered(false);
      setLiveTranscript(scenario.prompt);
      setPhase('prompt-listening');

      const t1 = window.setTimeout(() => {
        setPhase('processing');
      }, 850);

      const t2 = window.setTimeout(() => {
        setTurns([
          {
            id: `${scenario.id}-1-${Date.now()}`,
            userText: scenario.prompt,
            assistantText: scenario.response,
            serviceLabel: scenario.service,
            detailLabel: scenario.detailLabel,
            detailValue: scenario.detailValue,
          },
        ]);
        setPhase('responded');
      }, 1500);

      timersRef.current.push(t1, t2);
    },
    [clearTimers, stopSpeechRecognition]
  );

  // Allow service cards elsewhere on the page to trigger a demo scenario
  useEffect(() => {
    if (!externalTrigger) return;
    const found = DEMO_SCENARIOS.find((s) => s.id === externalTrigger.scenarioId);
    if (found) {
      runSimulatedPrompt(found);
    }
  }, [externalTrigger, runSimulatedPrompt]);

  const processCustomQuery = useCallback(
    (queryText: string) => {
      const cleaned = queryText.trim();
      if (!cleaned) return;
      clearTimers();
      setMicNotice(null);
      setLiveTranscript(cleaned);
      setPhase('processing');

      const { matchedScenario, fallbackResponse } = matchSpokenQuery(cleaned);

      const t1 = window.setTimeout(() => {
        if (matchedScenario) {
          setActiveScenario(matchedScenario);
          setFollowUpAnswered(false);
          setTurns([
            {
              id: `custom-${Date.now()}`,
              userText: cleaned,
              assistantText: matchedScenario.response,
              serviceLabel: matchedScenario.service,
              detailLabel: matchedScenario.detailLabel,
              detailValue: matchedScenario.detailValue,
            },
          ]);
        } else {
          setActiveScenario(null);
          setFollowUpAnswered(true);
          setTurns([
            {
              id: `custom-${Date.now()}`,
              userText: cleaned,
              assistantText: fallbackResponse,
              serviceLabel: 'Prototype',
              detailLabel: 'Demo scope',
              detailValue: 'Amazon · Flipkart · Zepto · Rapido',
            },
          ]);
        }
        setPhase('responded');
      }, 650);

      timersRef.current.push(t1);
    },
    [clearTimers]
  );

  const handleFollowUpClick = () => {
    if (!activeScenario || followUpAnswered) return;
    clearTimers();
    setLiveTranscript(activeScenario.followUpUserReply);
    setPhase('processing');

    const t1 = window.setTimeout(() => {
      setTurns((prev) => [
        ...prev,
        {
          id: `${activeScenario.id}-2-${Date.now()}`,
          userText: activeScenario.followUpUserReply,
          assistantText: activeScenario.followUpAssistantReply,
          serviceLabel: activeScenario.service,
          detailLabel: activeScenario.followUpDetailLabel,
          detailValue: activeScenario.followUpDetailValue,
        },
      ]);
      setFollowUpAnswered(true);
      setPhase('responded');
    }, 620);

    timersRef.current.push(t1);
  };

  const handleMicTap = () => {
    // If currently listening with real mic, stop cleanly
    if (phase === 'mic-listening') {
      stopSpeechRecognition();
      if (liveTranscript.trim()) {
        processCustomQuery(liveTranscript);
      } else {
        setPhase(turns.length > 0 ? 'responded' : 'idle');
      }
      return;
    }

    clearTimers();
    const Ctor = getSpeechRecognitionCtor();

    if (!Ctor) {
      setMicNotice(
        'Browser speech recognition is unavailable here. Tap any example prompt or type a question below.'
      );
      setShowTextFallback(true);
      return;
    }

    try {
      const recognition = new Ctor();
      recognition.lang = 'en-IN';
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognition.continuous = false;

      let capturedTranscript = '';

      recognition.onstart = () => {
        setMicNotice(null);
        setLiveTranscript('');
        setPhase('mic-listening');
      };

      recognition.onresult = (event) => {
        let combined = '';
        let hasFinal = false;
        for (let i = 0; i < event.results.length; i++) {
          combined += event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            hasFinal = true;
          }
        }
        capturedTranscript = combined.trim();
        setLiveTranscript(capturedTranscript);

        if (hasFinal && capturedTranscript) {
          stopSpeechRecognition();
          processCustomQuery(capturedTranscript);
        }
      };

      recognition.onerror = (event) => {
        recognitionRef.current = null;
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setMicNotice(
            'Microphone access was declined. You can tap any example prompt or type a question below.'
          );
          setShowTextFallback(true);
        } else if (event.error === 'no-speech') {
          setMicNotice('No speech was detected. Tap the microphone again or choose an example prompt.');
        } else {
          setMicNotice(
            'Voice capture could not start in this browser. Try an example prompt or type below.'
          );
          setShowTextFallback(true);
        }
        setPhase(turns.length > 0 ? 'responded' : 'idle');
      };

      recognition.onend = () => {
        recognitionRef.current = null;
        if (capturedTranscript) {
          processCustomQuery(capturedTranscript);
        } else {
          setPhase((current) =>
            current === 'mic-listening' ? (turns.length > 0 ? 'responded' : 'idle') : current
          );
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setMicNotice(
        'Voice recognition could not initialize in this environment. Try an example prompt or type below.'
      );
      setShowTextFallback(true);
      setPhase(turns.length > 0 ? 'responded' : 'idle');
    }
  };

  const handleReset = () => {
    clearTimers();
    stopSpeechRecognition();
    setTurns([]);
    setActiveScenario(null);
    setFollowUpAnswered(false);
    setLiveTranscript('');
    setMicNotice(null);
    setPhase('idle');
  };

  const handleTypedSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!typedQuery.trim()) return;
    processCustomQuery(typedQuery);
    setTypedQuery('');
  };

  const isListening = phase === 'mic-listening' || phase === 'prompt-listening';
  const isProcessing = phase === 'processing';
  const isActiveWave = isListening || isProcessing;

  const statusLabel = (() => {
    if (phase === 'mic-listening') return 'Microphone active — speak now';
    if (phase === 'prompt-listening') return 'Simulating voice prompt...';
    if (phase === 'processing') return 'Bol.Do is checking your demo update...';
    if (phase === 'responded') return 'Tap the microphone or pick another prompt';
    return 'Tap the microphone to speak, or select a prompt below';
  })();

  return (
    <section
      id="voice-demo"
      className="relative py-24 sm:py-32 bg-[#080808] border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-14"
        >
          <h2 className="font-display font-bold text-[clamp(2.1rem,4vw,3.4rem)] tracking-[-0.03em] leading-[1.08] text-white text-balance">
            Don&apos;t search. <span className="text-[#FFD600]">Just speak.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            One conversation can replace multiple app switches.
          </p>
        </motion.div>

        {/* Immersive Voice Assistant Stage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#111111] border border-white/10 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left / Center Voice Interaction Console */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col items-center justify-center text-center border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0c0c0c] relative">
              {/* Subtle radial glow when active */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 bg-[radial-gradient(circle_at_center,rgba(255,214,0,0.12),transparent_62%)] ${
                  isActiveWave ? 'opacity-100' : 'opacity-25'
                }`}
              />

              {/* Central Circular Microphone Button */}
              <div className="relative my-4 flex items-center justify-center">
                <motion.span
                  aria-hidden="true"
                  animate={
                    isListening
                      ? { scale: [1, 1.32, 1], opacity: [0.45, 0.08, 0.45] }
                      : { scale: 1, opacity: 0.15 }
                  }
                  transition={
                    isListening
                      ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.3 }
                  }
                  className="absolute w-36 h-36 rounded-full border border-[#FFD600]/40"
                />
                <motion.span
                  aria-hidden="true"
                  animate={
                    isListening
                      ? { scale: [1, 1.18, 1], opacity: [0.6, 0.2, 0.6] }
                      : { scale: 1, opacity: 0.25 }
                  }
                  transition={
                    isListening
                      ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: 0.15 }
                      : { duration: 0.3 }
                  }
                  className="absolute w-28 h-28 rounded-full border border-[#FFD600]/40"
                />

                <button
                  type="button"
                  onClick={handleMicTap}
                  aria-label={
                    phase === 'mic-listening'
                      ? 'Stop microphone listening'
                      : 'Tap microphone to speak'
                  }
                  aria-pressed={phase === 'mic-listening'}
                  className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${
                    phase === 'mic-listening'
                      ? 'bg-[#FFD600] text-[#080808] shadow-[0_0_48px_rgba(255,214,0,0.45)] scale-105'
                      : 'bg-[#141414] border border-[#FFD600]/55 text-[#FFD600] hover:bg-[#FFD600] hover:text-[#080808] hover:shadow-[0_0_40px_rgba(255,214,0,0.28)] active:scale-95'
                  }`}
                >
                  {phase === 'mic-listening' ? (
                    <MicOff className="w-9 h-9 stroke-[2.1]" aria-hidden="true" />
                  ) : (
                    <Mic className="w-9 h-9 stroke-[2.1]" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Animated Audio Waveform */}
              <div
                className="flex items-center justify-center gap-1.5 h-14 mt-5"
                aria-hidden="true"
              >
                {WAVEFORM_BARS.map((height, idx) => (
                  <span
                    key={idx}
                    style={{
                      height: `${isActiveWave ? height : Math.max(8, Math.round(height * 0.26))}px`,
                      animationDelay: `${idx * 0.08}s`,
                    }}
                    className={`w-[3px] rounded-full transition-all duration-300 ${
                      isActiveWave
                        ? 'bg-[#FFD600] animate-wave-bar'
                        : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>

              {/* Honest Listening / Status Indicator */}
              <div className="mt-4 min-h-[3.25rem] flex flex-col items-center justify-center space-y-1.5 relative z-10">
                <p
                  aria-live="polite"
                  className={`text-sm font-medium ${
                    isListening || isProcessing ? 'text-[#FFD600]' : 'text-[#A1A1A1]'
                  }`}
                >
                  {statusLabel}
                </p>

                {liveTranscript && (isListening || isProcessing) && (
                  <p className="text-base text-white font-medium max-w-sm">
                    “{liveTranscript}”
                  </p>
                )}
              </div>

              {micNotice && (
                <p
                  role="status"
                  className="mt-3 text-xs text-[#A1A1A1] bg-[#141414] border border-white/10 rounded-xl px-4 py-2.5 max-w-md leading-relaxed"
                >
                  {micNotice}
                </p>
              )}

              {/* Optional Text Fallback Input (shown if mic unavailable or requested) */}
              {showTextFallback ? (
                <form
                  onSubmit={handleTypedSubmit}
                  className="mt-5 w-full max-w-md flex items-center gap-2 relative z-10"
                >
                  <input
                    type="text"
                    value={typedQuery}
                    onChange={(e) => setTypedQuery(e.target.value)}
                    placeholder="Ask about Amazon, Flipkart, Zepto, or Rapido..."
                    aria-label="Type a demo voice query"
                    className="flex-1 bg-[#141414] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-[#A1A1A1]/70 focus:border-[#FFD600] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Send query"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FFD600] text-[#080808] hover:bg-[#ffe147] transition-colors shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowTextFallback(true)}
                  className="mt-4 text-xs text-[#A1A1A1] hover:text-white underline underline-offset-4 transition-colors cursor-pointer relative z-10"
                >
                  Prefer typing instead?
                </button>
              )}

              {/* Example Prompts */}
              <div className="mt-8 w-full relative z-10">
                <p className="text-xs text-[#A1A1A1] mb-3">Try an example prompt</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {DEMO_SCENARIOS.map((scenario) => {
                    const isSelected = activeScenario?.id === scenario.id && turns.length > 0;
                    return (
                      <button
                        key={scenario.id}
                        type="button"
                        onClick={() => runSimulatedPrompt(scenario)}
                        className={`text-left px-4 py-3 rounded-xl border text-[13.5px] leading-snug transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'bg-[#191919] border-[#FFD600]/65 text-white'
                            : 'bg-[#141414] border-white/10 text-white/85 hover:border-white/25 hover:bg-[#191919]'
                        }`}
                      >
                        “{scenario.prompt}”
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Live Conversational Output Cards */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[420px] bg-[#111111]">
              <div className="flex items-center justify-between pb-5 border-b border-white/[0.08]">
                <div className="flex items-center gap-2 text-sm text-[#A1A1A1]">
                  <span className="font-display font-semibold text-white">Conversation</span>
                  <span aria-hidden="true">·</span>
                  <span>Simulated demo</span>
                </div>

                {turns.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs text-[#A1A1A1] hover:text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              <div className="flex-1 py-6 flex flex-col justify-center space-y-5">
                <AnimatePresence mode="wait">
                  {turns.length === 0 && !isListening && !isProcessing ? (
                    <motion.div
                      key="empty-state"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-10 space-y-3"
                    >
                      <p className="font-display text-xl font-semibold text-white">
                        Ready when you are.
                      </p>
                      <p className="text-sm text-[#A1A1A1] max-w-sm mx-auto leading-relaxed">
                        Select any example prompt on the left or tap the microphone to
                        see how Bol.Do responds in a single conversation.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="conversation-feed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-4"
                    >
                      {turns.map((turn) => (
                        <motion.div
                          key={turn.id}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="space-y-3"
                        >
                          {/* User bubble */}
                          <div className="flex justify-end">
                            <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#1a1a1a] border border-white/10 px-4 py-3">
                              <p className="text-sm text-white leading-relaxed">
                                {turn.userText}
                              </p>
                            </div>
                          </div>

                          {/* Bol.Do assistant card */}
                          <div className="rounded-2xl rounded-bl-md bg-[#141414] border border-white/10 p-5 space-y-3">
                            <div className="flex items-center justify-between text-xs text-[#A1A1A1]">
                              <span className="font-display font-semibold text-[#FFD600]">
                                Bol.Do
                              </span>
                              {turn.serviceLabel && <span>{turn.serviceLabel}</span>}
                            </div>

                            <p className="text-[15px] text-white leading-relaxed">
                              {turn.assistantText}
                            </p>

                            {turn.detailLabel && turn.detailValue && (
                              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-4 text-xs">
                                <span className="text-[#A1A1A1]">{turn.detailLabel}</span>
                                <span className="text-white/90 font-mono tabular-nums text-right">
                                  {turn.detailValue}
                                </span>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      ))}

                      {/* Contextual Follow-up Prompt */}
                      {activeScenario && !followUpAnswered && phase === 'responded' && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, delay: 0.12 }}
                          className="rounded-2xl bg-[#0b0b0b] border border-[#FFD600]/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <p className="text-xs text-[#FFD600] font-medium">
                              Contextual follow-up
                            </p>
                            <p className="text-sm text-white/90">
                              {activeScenario.followUpQuestion}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={handleFollowUpClick}
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFD600] text-[#080808] font-display text-xs font-semibold hover:bg-[#ffe147] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Ask follow-up</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </motion.div>
                      )}

                      {/* Processing indicator inside feed */}
                      {isProcessing && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="rounded-2xl bg-[#141414] border border-white/10 px-5 py-4 flex items-center gap-3"
                        >
                          <span className="text-xs font-display font-semibold text-[#FFD600]">
                            Bol.Do
                          </span>
                          <span className="text-sm text-[#A1A1A1]">
                            Preparing simulated update...
                          </span>
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Honest prototype note */}
              <div className="pt-4 border-t border-white/[0.08] text-xs text-[#A1A1A1] flex flex-wrap items-center justify-between gap-2">
                <span>Simulated demonstration responses · Not live order data</span>
                <span>Mic activates only on tap</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
