import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Square, Volume2 } from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  isSpeechOutputSupported,
  isVoiceInputSupported,
  speakText,
  startVoiceRecognition,
  stopSpeaking,
  type ActiveVoiceInfo,
  type SpeechSpeed,
  type VoiceErrorCode
} from '../utils/voiceAssistant';

interface VoiceMicButtonProps {
  lang: Lang;
  onTranscript: (text: string) => void;
  className?: string;
}

export function VoiceMicButton({ lang, onTranscript, className = '' }: VoiceMicButtonProps) {
  const isKn = lang === 'kn';
  const [listening, setListening] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const stopRef = useRef<(() => void) | null>(null);
  const hintTimerRef = useRef<number | null>(null);

  const showHint = (msg: string) => {
    setHint(msg);
    if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current);
    hintTimerRef.current = window.setTimeout(() => setHint(null), 3200);
  };

  useEffect(() => {
    return () => {
      stopRef.current?.();
      if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current);
    };
  }, []);

  const handleToggle = () => {
    if (listening) {
      stopRef.current?.();
      stopRef.current = null;
      setListening(false);
      return;
    }

    if (!isVoiceInputSupported()) {
      showHint(
        isKn
          ? 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಹುಡುಕಾಟ ಲಭ್ಯವಿಲ್ಲ — Chrome / Edge ಬಳಸಿ.'
          : 'Voice input is unavailable in this browser — try Chrome or Edge.'
      );
      return;
    }

    setHint(null);
    setListening(true);
    stopRef.current = startVoiceRecognition(lang, {
      onResult: (transcript) => {
        onTranscript(transcript);
        showHint(isKn ? `ಕೇಳಿಸಿದ್ದು: "${transcript}"` : `Heard: "${transcript}"`);
      },
      onError: (code: VoiceErrorCode) => {
        if (code === 'not-allowed') {
          showHint(
            isKn
              ? 'ಮೈಕ್ ಅನುಮತಿ (Microphone permission) ನೀಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
              : 'Please allow microphone permission and try again.'
          );
        } else if (code === 'no-speech') {
          showHint(
            isKn
              ? 'ಧ್ವನಿ ಕೇಳಿಸಲಿಲ್ಲ — ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ ಮತ್ತೆ ಒತ್ತಿ.'
              : 'No speech detected — please speak clearly and try again.'
          );
        } else {
          showHint(
            isKn
              ? 'ಧ್ವನಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ — ಟೈಪ್ ಮಾಡಿ ಹುಡುಕಬಹುದು.'
              : 'Could not capture voice — you can type to search.'
          );
        }
      },
      onEnd: () => {
        setListening(false);
        stopRef.current = null;
      }
    });
  };

  return (
    <div className={`no-print relative shrink-0 ${className}`}>
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={listening}
        aria-label={
          listening
            ? isKn
              ? 'ಧ್ವನಿ ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ'
              : 'Stop voice search'
            : isKn
              ? 'ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಿ ಹುಡುಕಿ'
              : 'Search by voice'
        }
        title={
          listening
            ? isKn
              ? 'ಕೇಳುತ್ತಿದೆ... ನಿಲ್ಲಿಸಲು ಒತ್ತಿ'
              : 'Listening... tap to stop'
            : isKn
              ? 'ಧ್ವನಿ ಹುಡುಕಾಟ (ಮಾತನಾಡಿ ಹುಡುಕಿ)'
              : 'Voice Search (Speak to search)'
        }
        className={`touch-target min-h-[44px] px-3 rounded-xl border inline-flex items-center justify-center gap-1.5 text-xs font-bold tactile-press ${
          listening
            ? 'bg-rose-500/20 border-rose-400 text-rose-200 animate-pulse'
            : 'bg-navy-900/90 border-gold-500/35 hover:border-gold-400 text-gold-200'
        }`}
      >
        {listening ? <MicOff className="w-4 h-4 shrink-0" /> : <Mic className="w-4 h-4 shrink-0" />}
        <span className="hidden sm:inline">
          {listening
            ? isKn
              ? 'ಕೇಳುತ್ತಿದೆ...'
              : 'Listening...'
            : isKn
              ? 'ಮಾತನಾಡಿ'
              : 'Speak'}
        </span>
      </button>

      {hint && (
        <div
          role="status"
          aria-live="polite"
          className="absolute right-0 top-[calc(100%+6px)] z-30 w-60 max-w-[78vw] rounded-xl bg-navy-900 border border-gold-500/45 px-3 py-2 text-[11.5px] text-ivory shadow-xl leading-snug"
        >
          {hint}
        </div>
      )}
    </div>
  );
}

interface ReadAloudButtonProps {
  lang: Lang;
  text: string;
  className?: string;
}

const SPEED_CYCLE: readonly SpeechSpeed[] = [1.0, 1.1, 0.9];

export function ReadAloudButton({ lang, text, className = '' }: ReadAloudButtonProps) {
  const isKn = lang === 'kn';
  const [speaking, setSpeaking] = useState(false);
  const [speed, setSpeed] = useState<SpeechSpeed>(1.0);
  const [voiceInfo, setVoiceInfo] = useState<ActiveVoiceInfo | null>(null);

  useEffect(() => {
    return () => {
      if (speaking) stopSpeaking();
    };
  }, [speaking]);

  useEffect(() => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, text]);

  const startPlayback = (nextSpeed: SpeechSpeed) => {
    if (!isSpeechOutputSupported()) return;
    speakText(text, lang, {
      speed: nextSpeed,
      onStart: (info) => {
        setVoiceInfo(info);
        setSpeaking(true);
      },
      onEnd: () => setSpeaking(false),
      onError: () => setSpeaking(false)
    });
  };

  const handleToggle = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    startPlayback(speed);
  };

  const handleCycleSpeed = () => {
    const nextIdx = (SPEED_CYCLE.indexOf(speed) + 1) % SPEED_CYCLE.length;
    const nextSpeed = SPEED_CYCLE[nextIdx];
    setSpeed(nextSpeed);
    if (speaking) {
      startPlayback(nextSpeed);
    }
  };

  const voiceTitle = voiceInfo
    ? `${voiceInfo.name}${!voiceInfo.isNatural && isKn ? ' — ಸಹಜ ಧ್ವನಿಗಾಗಿ Microsoft Edge ಬಳಸಿ' : ''}`
    : isKn
      ? 'ಗಟ್ಟಿಯಾಗಿ ಓದಿ ಕೇಳಿ'
      : 'Read aloud';

  return (
    <div className={`no-print inline-flex items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={speaking}
        title={voiceTitle}
        aria-label={
          speaking
            ? isKn
              ? 'ಓದುವುದನ್ನು ನಿಲ್ಲಿಸಿ'
              : 'Stop reading aloud'
            : isKn
              ? 'ಗಟ್ಟಿಯಾಗಿ ಓದಿ ಕೇಳಿ'
              : 'Read aloud'
        }
        className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold tactile-press ${
          speaking
            ? 'bg-amber-500/20 border-amber-400 text-amber-200'
            : 'bg-navy-900 border-gold-500/35 hover:border-gold-400 text-gold-200'
        }`}
      >
        {speaking ? (
          <>
            <Square className="w-3.5 h-3.5 shrink-0 fill-current" />
            <span>{isKn ? 'ನಿಲ್ಲಿಸಿ' : 'Stop'}</span>
          </>
        ) : (
          <>
            <Volume2 className="w-4 h-4 shrink-0" />
            <span>{isKn ? 'ಕೇಳಿ' : 'Listen'}</span>
          </>
        )}
      </button>

      {speaking && (
        <button
          type="button"
          onClick={handleCycleSpeed}
          aria-label={isKn ? 'ಓದುವ ವೇಗ ಬದಲಿಸಿ' : 'Change reading speed'}
          title={voiceTitle}
          className="min-h-[44px] px-2.5 py-2 rounded-xl bg-navy-900 border border-gold-500/35 hover:border-gold-400 text-gold-200 text-xs font-mono font-bold tactile-press"
        >
          {speed.toFixed(1)}x
        </button>
      )}
    </div>
  );
}