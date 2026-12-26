import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  History,
  Layers,
  RotateCcw,
  Shuffle,
  Sparkles,
  XCircle
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { GLOSSARY_TERMS, type GlossaryCategory } from '../data/glossary';
import {
  AIBE_SUBJECT_LABELS,
  evaluateAibeQuiz,
  filterAibeMcqs,
  filterGlossaryFlashcards,
  type AibeSubject
} from '../data/studyPracticeData';

const FLASHCARD_STORAGE_KEY = 'nyaya-devate-flashcards-mastered';
const AIBE_BOOKMARKS_KEY = 'nyaya-devate-aibe-bookmarks';
const AIBE_HISTORY_KEY = 'nyaya-devate-aibe-history';

interface AibeAttemptRecord {
  id: string;
  date: string;
  subject: AibeSubject | 'ALL';
  correct: number;
  total: number;
  scorePercent: number;
  passed: boolean;
}

const FLASHCARD_CATEGORIES: ReadonlyArray<{ id: GlossaryCategory | 'ALL'; kn: string; en: string }> = [
  { id: 'ALL', kn: 'ಎಲ್ಲಾ ವರ್ಗಗಳು', en: 'All Categories' },
  { id: 'CONSTITUTIONAL', kn: 'ಸಂವಿಧಾನ', en: 'Constitutional' },
  { id: 'CRIMINAL', kn: 'ಕ್ರಿಮಿನಲ್ (BNS/BNSS)', en: 'Criminal (BNS/BNSS)' },
  { id: 'EVIDENCE_ADR', kn: 'ಸಾಕ್ಷ್ಯ (BSA) & ADR', en: 'Evidence (BSA) & ADR' },
  { id: 'CIVIL_COURT', kn: 'ಸಿವಿಲ್ & ಕೋರ್ಟ್', en: 'Civil & Court' },
  { id: 'CONTRACT_FAMILY', kn: 'ಒಪ್ಪಂದ & ಕುಟುಂಬ', en: 'Contract & Family' },
  { id: 'PROPERTY_KA', kn: 'ಕರ್ನಾಟಕ ಆಸ್ತಿ', en: 'Karnataka Property' },
  { id: 'CONSUMER_RTI', kn: 'ಗ್ರಾಹಕ, RTI & ಸೈಬರ್', en: 'Consumer, RTI & Cyber' },
  { id: 'LATIN_MAXIMS', kn: 'ಲ್ಯಾಟಿನ್ ಸೂತ್ರಗಳು', en: 'Latin Maxims' }
];

function loadStringSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.filter((x): x is string => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function saveStringSet(key: string, set: Set<string>) {
  try {
    localStorage.setItem(key, JSON.stringify([...set]));
  } catch {
    // ignore restricted storage
  }
}

function loadAttemptHistory(): AibeAttemptRecord[] {
  try {
    const raw = localStorage.getItem(AIBE_HISTORY_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.slice(0, 5) : [];
  } catch {
    return [];
  }
}

function saveAttemptHistory(records: AibeAttemptRecord[]) {
  try {
    localStorage.setItem(AIBE_HISTORY_KEY, JSON.stringify(records.slice(0, 5)));
  } catch {
    // ignore restricted storage
  }
}

export function GlossaryFlashcardsPanel({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const [category, setCategory] = useState<GlossaryCategory | 'ALL'>('ALL');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => loadStringSet(FLASHCARD_STORAGE_KEY));
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    const base = filterGlossaryFlashcards(GLOSSARY_TERMS, category, onlyUnmastered, masteredIds);
    if (shuffleSeed === 0) return base;
    const copy = [...base];
    let s = shuffleSeed * 2654435761;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const j = s % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [category, onlyUnmastered, masteredIds, shuffleSeed]);

  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const current = deck[safeIndex] ?? null;
  const masteredPercent = Math.round((masteredIds.size / Math.max(1, GLOSSARY_TERMS.length)) * 100);

  const toggleMastered = (id: string, markKnown: boolean) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (markKnown) next.add(id);
      else next.delete(id);
      saveStringSet(FLASHCARD_STORAGE_KEY, next);
      return next;
    });
    setFlipped(false);
    if (safeIndex + 1 < deck.length) {
      setIndex(safeIndex + 1);
    }
  };

  const handleResetProgress = () => {
    const empty = new Set<string>();
    setMasteredIds(empty);
    saveStringSet(FLASHCARD_STORAGE_KEY, empty);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-gold-500/25 bg-navy-900/80 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="w-full flex-1 min-w-0 flex items-center gap-2 text-sm font-bold text-gold-300">
            <Layers className="w-4 h-4" />
            <span>
              {isKn
                ? `${GLOSSARY_TERMS.length} ಕಾನೂನು ಪದಗಳ ಇಂಟರಾಕ್ಟಿವ್ Flashcards`
                : `${GLOSSARY_TERMS.length}-Term Interactive Legal Flashcards`}
            </span>
          </div>
          <div className="self-start shrink-0 flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 font-semibold">
              {isKn
                ? `ಕಲಿತದ್ದು: ${masteredIds.size}/${GLOSSARY_TERMS.length} (${masteredPercent}%)`
                : `Mastered: ${masteredIds.size}/${GLOSSARY_TERMS.length} (${masteredPercent}%)`}
            </span>
            <button
              type="button"
              onClick={() => {
                setShuffleSeed((n) => n + 1);
                setIndex(0);
                setFlipped(false);
              }}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-navy-950 border border-gold-500/30 text-gold-200 hover:bg-navy-800"
            >
              <Shuffle className="w-3.5 h-3.5" />
              {isKn ? 'ಷಫಲ್' : 'Shuffle'}
            </button>
            <button
              type="button"
              onClick={handleResetProgress}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-navy-950 border border-ivory/15 text-slateMuted hover:text-ivory"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {isKn ? 'ರೀಸೆಟ್' : 'Reset'}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FLASHCARD_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setCategory(c.id);
                setIndex(0);
                setFlipped(false);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-medium border transition ${
                category === c.id
                  ? 'bg-gold-500/20 text-gold-300 border-gold-400/60'
                  : 'bg-navy-950/70 text-slateMuted border-gold-500/15 hover:text-ivory'
              }`}
            >
              {isKn ? c.kn : c.en}
            </button>
          ))}
        </div>

        <label className="inline-flex items-center gap-2 text-xs text-ivory/85 cursor-pointer">
          <input
            type="checkbox"
            checked={onlyUnmastered}
            onChange={(e) => {
              setOnlyUnmastered(e.target.checked);
              setIndex(0);
              setFlipped(false);
            }}
          />
          {isKn ? 'ಇನ್ನೂ ಕಲಿಯದ ಪದಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸಿ' : 'Show unmastered cards only'}
        </label>
      </div>

      {!current ? (
        <div className="rounded-2xl border border-emerald-500/35 bg-emerald-950/25 p-8 text-center space-y-3">
          <Sparkles className="w-8 h-8 text-emerald-400 mx-auto" />
          <p className="text-sm font-semibold text-emerald-200">
            {isKn
              ? 'ಈ ವರ್ಗದ ಎಲ್ಲಾ ಪದಗಳನ್ನೂ ನೀವು ಕಲಿತಿದ್ದೀರಿ!'
              : 'You have mastered all cards in this filter!'}
          </p>
          <button
            type="button"
            onClick={() => setOnlyUnmastered(false)}
            className="px-4 py-2 rounded-xl bg-gold-500 text-navy-950 font-bold text-xs"
          >
            {isKn ? 'ಎಲ್ಲಾ ಕಾರ್ಡ್‌ಗಳನ್ನು ಮತ್ತೆ ತೋರಿಸಿ' : 'Show All Cards Again'}
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-gold-500/30 bg-navy-900/85 p-5 sm:p-7 space-y-5">
          <div className="flex items-center justify-between text-xs text-slateMuted">
            <span>
              {isKn ? `ಕಾರ್ಡ್ ${safeIndex + 1} / ${deck.length}` : `Card ${safeIndex + 1} of ${deck.length}`}
            </span>
            <span className="font-mono text-gold-300">{current.lawRef}</span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="w-full min-h-[210px] rounded-2xl border border-gold-500/30 bg-navy-950/80 hover:border-gold-400/60 p-6 flex flex-col items-center justify-center text-center gap-3 transition cursor-pointer"
          >
            {!flipped ? (
              <>
                <span className="text-[11px] uppercase tracking-widest text-gold-400 font-semibold">
                  {isKn ? 'ಅರ್ಥ ನೋಡಲು ಕಾರ್ಡ್ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ' : 'Tap Card to Reveal Meaning'}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ivory">
                  {isKn ? current.termKn : current.termEn}
                </h3>
                <p className="text-sm text-gold-300/90">
                  {isKn ? current.termEn : current.termKn}
                </p>
              </>
            ) : (
              <>
                <span className="text-[11px] uppercase tracking-widest text-emerald-400 font-semibold">
                  {isKn ? 'ವಿವರಣೆ & ಕಾನೂನು ಅರ್ಥ' : 'Legal Meaning & Citation'}
                </span>
                <p className="text-sm sm:text-base text-ivory leading-relaxed max-w-2xl">
                  {isKn ? current.meaningKn : current.meaningEn}
                </p>
                <p className="text-xs text-slateMuted leading-relaxed max-w-2xl border-t border-ivory/10 pt-2">
                  {isKn ? current.meaningEn : current.meaningKn}
                </p>
              </>
            )}
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeIndex <= 0}
                onClick={() => {
                  setIndex((i) => Math.max(0, i - 1));
                  setFlipped(false);
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-navy-950 border border-gold-500/25 text-xs text-ivory disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
                {isKn ? 'ಹಿಂದಿನದು' : 'Prev'}
              </button>
              <button
                type="button"
                disabled={safeIndex >= deck.length - 1}
                onClick={() => {
                  setIndex((i) => Math.min(deck.length - 1, i + 1));
                  setFlipped(false);
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-navy-950 border border-gold-500/25 text-xs text-ivory disabled:opacity-40"
              >
                {isKn ? 'ಮುಂದಿನದು' : 'Next'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => toggleMastered(current.id, false)}
                className="px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs font-semibold hover:bg-amber-500/25"
              >
                {isKn ? 'ಮತ್ತೆ ಅಭ್ಯಾಸ' : 'Review Again'}
              </button>
              <button
                type="button"
                onClick={() => toggleMastered(current.id, true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-xs font-semibold hover:bg-emerald-500/30"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {isKn ? 'ಗೊತ್ತಿದೆ ✓' : 'I Know This ✓'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function AibeTimedQuizPanel({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const [subject, setSubject] = useState<AibeSubject | 'ALL'>('ALL');
  const [setLimit, setSetLimit] = useState<number>(25);
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [timedMode, setTimedMode] = useState(true);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [bookmarks, setBookmarks] = useState<Set<string>>(() => loadStringSet(AIBE_BOOKMARKS_KEY));
  const [history, setHistory] = useState<AibeAttemptRecord[]>(() => loadAttemptHistory());

  const questions = useMemo(() => {
    const base = filterAibeMcqs(subject);
    const filtered = onlyBookmarked ? base.filter((q) => bookmarks.has(q.id)) : base;
    if (onlyBookmarked || setLimit <= 0) return filtered;
    return filtered.slice(0, Math.min(setLimit, filtered.length));
  }, [subject, setLimit, onlyBookmarked, bookmarks]);

  const initialSeconds = Math.max(60, questions.length * 90);
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(Math.max(60, questions.length * 90));
  }, [subject, setLimit, onlyBookmarked, timedMode, questions.length]);

  const summary = evaluateAibeQuiz(questions, answers);

  const finalizeSubmit = () => {
    setSubmitted(true);
    if (questions.length > 0) {
      const rec: AibeAttemptRecord = {
        id: `${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        subject,
        correct: summary.correct,
        total: summary.total,
        scorePercent: summary.scorePercent,
        passed: summary.passedAibe45
      };
      setHistory((prev) => {
        const next = [rec, ...prev].slice(0, 5);
        saveAttemptHistory(next);
        return next;
      });
    }
  };

  useEffect(() => {
    if (!timedMode || submitted || questions.length === 0) return;
    if (secondsLeft <= 0) {
      finalizeSubmit();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [timedMode, submitted, secondsLeft, questions.length]);

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveStringSet(AIBE_BOOKMARKS_KEY, next);
      return next;
    });
  };

  const handleRestart = () => {
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(Math.max(60, questions.length * 90));
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-gold-500/25 bg-navy-900/85 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="w-full flex-1 min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-gold-300 flex items-center gap-2 leading-[1.65] break-words">
              <Award className="w-4 h-4" />
              {isKn
                ? 'AIBE ಶೈಲಿಯ MCQ ಅಭ್ಯಾಸ ಕ್ವಿಜ್ (50 ಪ್ರಶ್ನೆಗಳು — BNS / BNSS / BSA)'
                : 'AIBE-Style MCQ Practice Quiz (50 Questions — 2026 Syllabus)'}
            </h2>
            <p className="text-xs text-slateMuted mt-0.5">
              {isKn
                ? 'ಋಣಾತ್ಮಕ ಅಂಕವಿಲ್ಲ • ಉತ್ತೀರ್ಣ ಗುರಿ: 45% • ಪ್ರಶ್ನೆ ಬುಕ್‌ಮಾರ್ಕ್ & ಸ್ಕೋರ್ ಹಿಸ್ಟರಿ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಉಳಿಯುತ್ತದೆ.'
                : 'Zero negative marking • 45% General pass benchmark • Bookmarks & attempt history stay 100% on your device.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {timedMode && (
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono font-bold border ${
                  secondsLeft < 120
                    ? 'bg-rose-500/20 border-rose-400/50 text-rose-200'
                    : 'bg-navy-950 border-gold-500/35 text-gold-300'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
              </span>
            )}
            <button
              type="button"
              onClick={() => setTimedMode((t) => !t)}
              className={`px-3 py-1.5 rounded-xl font-semibold border transition ${
                timedMode
                  ? 'bg-gold-500/20 border-gold-400/60 text-gold-200'
                  : 'bg-navy-950 border-ivory/20 text-slateMuted'
              }`}
            >
              {timedMode
                ? isKn
                  ? 'ಟೈಮರ್: ON'
                  : 'Timer: ON'
                : isKn
                  ? 'ಅಭ್ಯಾಸ ಮೋಡ್'
                  : 'Practice Mode'}
            </button>
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-navy-950 border border-gold-500/30 text-gold-200 hover:bg-navy-800"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {isKn ? 'ಮತ್ತೆ ಶುರು' : 'Restart'}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {AIBE_SUBJECT_LABELS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSubject(s.id)}
              className={`px-3 py-1 rounded-lg text-xs font-medium border transition ${
                subject === s.id
                  ? 'bg-gold-500/20 text-gold-300 border-gold-400/60'
                  : 'bg-navy-950/70 text-slateMuted border-gold-500/15 hover:text-ivory'
              }`}
            >
              {isKn ? s.kn : s.en}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-ivory/10 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-slateMuted">{isKn ? 'ಪ್ರಶ್ನೆ ಸೆಟ್:' : 'Quiz Set:'}</span>
            {[10, 25, 50].map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={!onlyBookmarked && setLimit === n}
                onClick={() => {
                  setOnlyBookmarked(false);
                  setSetLimit(n);
                }}
                className={`px-2.5 py-1 rounded-lg border font-semibold transition ${
                  !onlyBookmarked && setLimit === n
                    ? 'bg-gold-500/20 border-gold-400/60 text-gold-200'
                    : 'bg-navy-950/70 border-ivory/15 text-slateMuted hover:text-ivory'
                }`}
              >
                {n === 50 ? (isKn ? 'ಎಲ್ಲಾ 50' : 'All 50') : `${n} Q`}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOnlyBookmarked((b) => !b)}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border font-semibold transition ${
              onlyBookmarked
                ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                : 'bg-navy-950/70 border-ivory/15 text-slateMuted hover:text-ivory'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            {isKn ? `ಬುಕ್‌ಮಾರ್ಕ್ (${bookmarks.size})` : `Bookmarked (${bookmarks.size})`}
          </button>
        </div>

        {history.length > 0 && (
          <div className="rounded-xl bg-navy-950/70 border border-ivory/10 p-3 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-slateMuted">
              <span className="inline-flex items-center gap-1.5 font-semibold text-gold-300">
                <History className="w-3.5 h-3.5" />
                {isKn ? 'ನಿಮ್ಮ ಇತ್ತೀಚಿನ ಸ್ಕೋರ್ ಹಿಸ್ಟರಿ' : 'Recent Local Attempt History'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setHistory([]);
                  saveAttemptHistory([]);
                }}
                className="hover:text-ivory underline"
              >
                {isKn ? 'ಅಳಿಸಿ' : 'Clear'}
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {history.map((h) => (
                <span
                  key={h.id}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                    h.passed
                      ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-200'
                      : 'bg-amber-500/15 border-amber-400/35 text-amber-200'
                  }`}
                >
                  {h.date}: {h.correct}/{h.total} ({h.scorePercent}%)
                </span>
              ))}
            </div>
          </div>
        )}

        {submitted && (
          <div
            className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm ${
              summary.passedAibe45
                ? 'bg-emerald-950/40 border-emerald-500/45 text-emerald-100'
                : 'bg-amber-950/40 border-amber-500/45 text-amber-100'
            }`}
          >
            <div className="space-y-0.5">
              <div className="font-bold">
                {isKn
                  ? `ಫಲಿತಾಂಶ: ${summary.correct} / ${summary.total} (${summary.scorePercent}%) — ${summary.passedAibe45 ? 'AIBE 45% ಮಟ್ಟ ಪಾಸ್!' : 'ಇನ್ನೂ ಅಭ್ಯಾಸ ಅಗತ್ಯ (<45%)'}`
                  : `Score: ${summary.correct} / ${summary.total} (${summary.scorePercent}%) — ${summary.passedAibe45 ? 'Above AIBE 45% Pass Mark!' : 'Keep Practising (<45%)'}`}
              </div>
              <div className="text-xs opacity-85">
                {isKn
                  ? 'ಕೆಳಗೆ ಪ್ರತಿಯೊಂದು ಪ್ರಶ್ನೆಯ ಸರಿ ಉತ್ತರ ಮತ್ತು ಕಾನೂನು ವಿವರಣೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.'
                  : 'Review the verified statutory explanation below each question.'}
              </div>
            </div>
            <button
              type="button"
              onClick={handleRestart}
              className="px-4 py-2 rounded-xl bg-gold-500 text-navy-950 font-bold text-xs"
            >
              {isKn ? 'ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ' : 'Retake Quiz'}
            </button>
          </div>
        )}
      </div>

      {questions.length === 0 ? (
        <div className="rounded-2xl border border-gold-500/25 bg-navy-900/75 p-8 text-center space-y-2">
          <p className="text-sm text-ivory/85">
            {isKn
              ? 'ಇನ್ನೂ ಯಾವುದೇ ಪ್ರಶ್ನೆಯನ್ನು ಬುಕ್‌ಮಾರ್ಕ್ ಮಾಡಿಲ್ಲ.'
              : 'No bookmarked questions yet.'}
          </p>
          <button
            type="button"
            onClick={() => setOnlyBookmarked(false)}
            className="px-4 py-2 rounded-xl bg-gold-500 text-navy-950 font-bold text-xs"
          >
            {isKn ? 'ಎಲ್ಲಾ ಪ್ರಶ್ನೆಗಳನ್ನು ತೋರಿಸಿ' : 'Show All Questions'}
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {questions.map((q, idx) => {
            const picked = answers[q.id];
            const showExplanation = submitted || (!timedMode && picked !== undefined);
            const isCorrect = picked === q.correctIndex;
            const opts = isKn ? q.optionsKn : q.optionsEn;
            const isSaved = bookmarks.has(q.id);

            return (
              <article
                key={q.id}
                className="rounded-2xl border border-gold-500/20 bg-navy-900/75 p-4 sm:p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-semibold text-ivory leading-snug">
                    <span className="text-gold-400 mr-1.5">Q{idx + 1}.</span>
                    {isKn ? q.questionKn : q.questionEn}
                  </h3>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="hidden sm:inline text-[10px] font-mono text-slateMuted">
                      {q.statuteRef.split('•')[0]}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(q.id)}
                      aria-label={isKn ? 'ಪ್ರಶ್ನೆ ಬುಕ್‌ಮಾರ್ಕ್' : 'Bookmark question'}
                      className={`p-1.5 rounded-lg border transition ${
                        isSaved
                          ? 'bg-amber-500/20 border-amber-400/60 text-amber-300'
                          : 'bg-navy-950/70 border-ivory/15 text-slateMuted hover:text-ivory'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-2">
                  {opts.map((opt, optIdx) => {
                    const selected = picked === optIdx;
                    const rightOption = showExplanation && optIdx === q.correctIndex;
                    const wrongPicked = showExplanation && selected && !isCorrect;
                    return (
                      <button
                        key={`${q.id}-${optIdx}`}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition ${
                          rightOption
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100 font-semibold'
                            : wrongPicked
                              ? 'bg-rose-500/20 border-rose-400 text-rose-100'
                              : selected
                                ? 'bg-gold-500/20 border-gold-400 text-gold-200 font-semibold'
                                : 'bg-navy-950/70 border-ivory/10 text-ivory/85 hover:border-gold-400/50'
                        }`}
                      >
                        <span className="font-mono text-gold-400 mr-1.5">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {showExplanation && (
                  <div
                    className={`rounded-xl border p-3 text-xs space-y-1 ${
                      isCorrect
                        ? 'bg-emerald-950/25 border-emerald-500/35 text-emerald-100'
                        : 'bg-navy-950/80 border-amber-500/35 text-ivory/90'
                    }`}
                  >
                    <div className="font-semibold flex items-center gap-1.5">
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <XCircle className="w-4 h-4 text-amber-400" />
                      )}
                      <span>{q.statuteRef}</span>
                    </div>
                    <p className="leading-relaxed opacity-90">
                      {isKn ? q.explanationKn : q.explanationEn}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {!submitted && questions.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold-500/30 bg-navy-900/85 p-4">
          <span className="text-xs text-slateMuted">
            {isKn
              ? `ಉತ್ತರಿಸಿದ ಪ್ರಶ್ನೆಗಳು: ${summary.attempted} / ${summary.total}`
              : `Answered: ${summary.attempted} / ${summary.total}`}
          </span>
          <button
            type="button"
            onClick={finalizeSubmit}
            className="btn-gold-luxury px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold"
          >
            {isKn ? 'ಕ್ವಿಜ್ ಸಲ್ಲಿಸಿ & ಫಲಿತಾಂಶ ನೋಡಿ' : 'Submit Quiz & View Score'}
          </button>
        </div>
      )}
    </div>
  );
}