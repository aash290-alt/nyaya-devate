import { useState } from 'react';
import {
  Gavel,
  Sparkles,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Search,
  BookOpen,
  Trophy,
  Flame,
  Shuffle,
  Target
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  KJS_PRELIMS_MCQS,
  KJS_TRANSLATION_DRILLS,
  LEGAL_MYTH_BUSTERS,
  filterLegalMyths,
  type MythCategory
} from '../data/kjsAndMythBusterData';

export function KjsPracticeHubPanel({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const [mode, setMode] = useState<'prelims' | 'mains'>('prelims');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = KJS_PRELIMS_MCQS.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="space-y-5">
      <div className="surface-panel p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h3 className="flex items-center gap-2 text-base sm:text-lg font-bold text-gold-300">
              <Gavel className="w-5 h-5 text-gold-400 shrink-0" />
              {isKn
                ? 'KJS (ಕರ್ನಾಟಕ ಸಿವಿಲ್ ಜಡ್ಜ್) ಕನ್ನಡ ಅಭ್ಯಾಸ ಹಬ್'
                : 'KJS (Karnataka Civil Judge) Bilingual Practice Hub'}
            </h3>
            <p className="text-xs text-slateMuted">
              {isKn
                ? 'ಪ್ರಿಲಿಮ್ಸ್ MCQ ಅಭ್ಯಾಸ + ಮೇನ್ಸ್ ಕಾನೂನು ಕನ್ನಡ ಭಾಷಾಂತರ ಡ್ರಿಲ್‌ಗಳು (100% ಆಫ್‌ಲೈನ್).'
                : 'Prelims MCQ practice + Mains Legal Kannada translation drills (100% offline).'}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-pressed={mode === 'prelims'}
              onClick={() => setMode('prelims')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                mode === 'prelims'
                  ? 'bg-gold-500 text-navy-950 border-gold-300'
                  : 'bg-navy-950/75 text-ivory/85 border-gold-500/25'
              }`}
            >
              {isKn ? `ಪ್ರಿಲಿಮ್ಸ್ MCQ (${KJS_PRELIMS_MCQS.length})` : `Prelims MCQs (${KJS_PRELIMS_MCQS.length})`}
            </button>
            <button
              type="button"
              aria-pressed={mode === 'mains'}
              onClick={() => setMode('mains')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                mode === 'mains'
                  ? 'bg-gold-500 text-navy-950 border-gold-300'
                  : 'bg-navy-950/75 text-ivory/85 border-gold-500/25'
              }`}
            >
              {isKn ? 'ಮೇನ್ಸ್ ಕನ್ನಡ ಭಾಷಾಂತರ' : 'Mains Translation'}
            </button>
          </div>
        </div>

        {mode === 'prelims' && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gold-500/20 text-xs">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded-full bg-gold-500/15 text-gold-300 font-semibold">
                {isKn ? 'ಉತ್ತರಿಸಿದವು:' : 'Answered:'} {answeredCount}/{KJS_PRELIMS_MCQS.length}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 font-semibold">
                {isKn ? 'ಸರಿಯಾದವು:' : 'Score:'} {correctCount}/{KJS_PRELIMS_MCQS.length}
              </span>
            </div>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="inline-flex items-center gap-1 text-slateMuted hover:text-gold-300 font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {isKn ? 'ಮರುಪ್ರಾರಂಭಿಸಿ' : 'Reset'}
              </button>
            )}
          </div>
        )}
      </div>

      {mode === 'prelims' ? (
        <div className="space-y-4">
          {KJS_PRELIMS_MCQS.map((q, idx) => {
            const chosen = answers[q.id];
            const isAnswered = chosen !== undefined;
            const opts = isKn ? q.optionsKn : q.optionsEn;
            return (
              <div key={q.id} className="surface-panel p-5 space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="px-2.5 py-0.5 rounded-full bg-gold-500/15 text-gold-300 font-semibold">
                    Q{idx + 1} • {isKn ? q.subjectKn : q.subjectEn}
                  </span>
                  <span className="text-slateMuted">{q.citation}</span>
                </div>
                <p className="text-sm font-bold text-ivory leading-snug">
                  {isKn ? q.questionKn : q.questionEn}
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {opts.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    const isRight = optIdx === q.correctIndex;
                    let cls =
                      'bg-navy-950/75 text-ivory/90 border-gold-500/20 hover:border-gold-400/50';
                    if (isAnswered) {
                      if (isRight) cls = 'bg-emerald-500/20 text-emerald-200 border-emerald-400/60';
                      else if (isSelected) cls = 'bg-rose-500/20 text-rose-200 border-rose-400/60';
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`p-3 rounded-xl text-left text-xs font-medium border transition ${cls}`}
                      >
                        {String.fromCharCode(65 + optIdx)}. {opt}
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <div className="p-3 rounded-xl bg-navy-950/70 border border-gold-500/25 text-xs text-ivory/90 flex items-start gap-2">
                    {chosen === q.correctIndex ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <span>{isKn ? q.explanationKn : q.explanationEn}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {KJS_TRANSLATION_DRILLS.map((d) => {
            const open = Boolean(revealedIds[d.id]);
            return (
              <div key={d.id} className="surface-panel p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-300">
                    <BookOpen className="w-4 h-4" />
                    {d.englishTerm}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRevealedIds((p) => ({ ...p, [d.id]: !p[d.id] }))}
                    className="px-2.5 py-1 rounded-lg bg-gold-500/15 border border-gold-500/35 text-[11px] font-semibold text-gold-200"
                  >
                    {open ? (isKn ? 'ಮರೆಮಾಡಿ' : 'Hide') : isKn ? 'ಕನ್ನಡ ಪದ ನೋಡಿ' : 'Reveal Kannada'}
                  </button>
                </div>
                {open ? (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                    <div className="text-sm font-bold text-emerald-300">{d.kannadaOfficial}</div>
                    <p className="text-xs text-ivory/85">{isKn ? d.contextKn : d.contextEn}</p>
                  </div>
                ) : (
                  <p className="text-xs text-slateMuted">
                    {isKn
                      ? 'ಮೊದಲು ಮನಸ್ಸಿನಲ್ಲಿ ಕನ್ನಡ ಕಾನೂನು ಪದವನ್ನು ನೆನಪಿಸಿಕೊಂಡು ನಂತರ ಬಟನ್ ಒತ್ತಿ.'
                      : 'Recall the official Kannada judicial term, then click to verify.'}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const MYTH_CATEGORIES: Array<{ id: MythCategory | 'all'; kn: string; en: string }> = [
  { id: 'all', kn: 'ಎಲ್ಲಾ (52)', en: 'All (52)' },
  { id: 'police', kn: 'ಪೊಲೀಸ್ & FIR', en: 'Police & FIR' },
  { id: 'property', kn: 'ಆಸ್ತಿ & ಉತ್ತರಾಧಿಕಾರ', en: 'Property & Succession' },
  { id: 'family', kn: 'ಕುಟುಂಬ & ಮದುವೆ', en: 'Family & Marriage' },
  { id: 'money-rent', kn: 'ಬಾಡಿಗೆ & ಚೆಕ್', en: 'Rent & Cheque' },
  { id: 'consumer-cyber', kn: 'ಗ್ರಾಹಕ & ಸೈಬರ್', en: 'Consumer & Cyber' },
  { id: 'rights-traffic', kn: 'RTI & ನಾಗರಿಕ ಹಕ್ಕು', en: 'RTI & Traffic' }
];

export function MythBusterGamePanel({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const [view, setView] = useState<'game' | 'library'>('game');

  // Rapid-Fire Game state
  const [gameIdx, setGameIdx] = useState(0);
  const [picked, setPicked] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [attempted, setAttempted] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  // Library state
  const [category, setCategory] = useState<MythCategory | 'all'>('all');
  const [query, setQuery] = useState('');

  const currentCard = LEGAL_MYTH_BUSTERS[gameIdx % LEGAL_MYTH_BUSTERS.length];
  const filteredMyths = filterLegalMyths(category, query);
  const accuracy = attempted > 0 ? Math.round((score / attempted) * 100) : 0;
  const progressPct = Math.round((((gameIdx % LEGAL_MYTH_BUSTERS.length) + 1) / LEGAL_MYTH_BUSTERS.length) * 100);

  const handleGuess = (guessFact: boolean) => {
    if (picked !== null) return;
    setPicked(guessFact);
    setAttempted((a) => a + 1);
    if (guessFact === currentCard.isFact) {
      setScore((s) => s + 1);
      setStreak((st) => {
        const next = st + 1;
        setBestStreak((b) => Math.max(b, next));
        return next;
      });
    } else {
      setStreak(0);
    }
  };

  const handleNextCard = () => {
    setPicked(null);
    setGameIdx((i) => (i + 1) % LEGAL_MYTH_BUSTERS.length);
  };

  const handleRandomCard = () => {
    setPicked(null);
    setGameIdx(Math.floor(Math.random() * LEGAL_MYTH_BUSTERS.length));
  };

  const handleResetGame = () => {
    setPicked(null);
    setGameIdx(0);
    setScore(0);
    setAttempted(0);
    setStreak(0);
  };

  return (
    <div className="space-y-5">
      <div className="surface-panel p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="flex items-center gap-2 text-base sm:text-lg font-bold text-gold-300">
              <Sparkles className="w-5 h-5 text-gold-400 shrink-0" />
              {isKn
                ? 'ಇಂಟರಾಕ್ಟಿವ್ ಕಾನೂನು ಆಟ & 52 Myth-Busters'
                : 'Interactive Law Game & 52 Legal Myth-Busters'}
            </h3>
            <p className="text-xs text-slateMuted">
              {isKn
                ? 'ಜನಸಾಮಾನ್ಯರಲ್ಲಿರುವ 52 ಕಾನೂನು ತಪ್ಪು ಕಲ್ಪನೆಗಳನ್ನು ಆಟದ ಮೂಲಕ ಮತ್ತು ಹುಡುಕಾಟದ ಮೂಲಕ ತಿಳಿಯಿರಿ.'
                : 'Test your legal instincts with Myth vs. Fact rapid-fire or browse all 52 statutory truths.'}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-pressed={view === 'game'}
              onClick={() => setView('game')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                view === 'game'
                  ? 'bg-gold-500 text-navy-950 border-gold-300 shadow'
                  : 'bg-navy-950/75 text-ivory/85 border-gold-500/25 hover:border-gold-400/50'
              }`}
            >
              {isKn ? 'ಮಿಥ್ಯೆ ಅಥವಾ ಸತ್ಯ? (ಆಟ)' : 'Myth or Fact? (Game)'}
            </button>
            <button
              type="button"
              aria-pressed={view === 'library'}
              onClick={() => setView('library')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                view === 'library'
                  ? 'bg-gold-500 text-navy-950 border-gold-300 shadow'
                  : 'bg-navy-950/75 text-ivory/85 border-gold-500/25 hover:border-gold-400/50'
              }`}
            >
              {isKn ? 'ಎಲ್ಲಾ 52 ಪಟ್ಟಿ' : 'Browse All 52'}
            </button>
          </div>
        </div>
      </div>

      {view === 'game' ? (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Left: Attractive Main Game Stage */}
          <div className="lg:col-span-8 surface-panel p-6 sm:p-7 space-y-6 border-gold-500/35">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-gold-500/15 border border-gold-500/35 text-gold-300 font-bold">
                  {isKn ? 'ಕಾರ್ಡ್' : 'Card'} {(gameIdx % LEGAL_MYTH_BUSTERS.length) + 1} / {LEGAL_MYTH_BUSTERS.length}
                </span>
                <span className="text-[11px] font-semibold text-slateMuted">
                  {currentCard.citation}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-navy-950 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold-500 to-emerald-400 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-navy-950/75 border border-gold-500/25 shadow-inner">
              <p className="text-base sm:text-xl font-bold text-ivory leading-relaxed text-center">
                “{isKn ? currentCard.statementKn : currentCard.statementEn}”
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <button
                type="button"
                disabled={picked !== null}
                onClick={() => handleGuess(false)}
                className="py-4 px-5 rounded-2xl bg-rose-500/15 hover:bg-rose-500/25 border-2 border-rose-400/45 hover:border-rose-400 text-rose-200 font-extrabold text-sm sm:text-base transition disabled:opacity-55"
              >
                {isKn ? '❌ ಇದು ಮಿಥ್ಯೆ (MYTH)' : '❌ MYTH (False)'}
              </button>
              <button
                type="button"
                disabled={picked !== null}
                onClick={() => handleGuess(true)}
                className="py-4 px-5 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 border-2 border-emerald-400/45 hover:border-emerald-400 text-emerald-200 font-extrabold text-sm sm:text-base transition disabled:opacity-55"
              >
                {isKn ? '✅ ಇದು ಸತ್ಯ (FACT)' : '✅ FACT (True)'}
              </button>
            </div>

            {picked !== null && (
              <div
                className={`p-4 sm:p-5 rounded-2xl border space-y-3 ${
                  picked === currentCard.isFact
                    ? 'bg-emerald-500/10 border-emerald-400/45'
                    : 'bg-amber-500/10 border-amber-400/45'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`text-xs sm:text-sm font-extrabold ${
                      picked === currentCard.isFact ? 'text-emerald-300' : 'text-amber-300'
                    }`}
                  >
                    {picked === currentCard.isFact
                      ? isKn
                        ? '🎉 ಅದ್ಭುತ! ಸರಿ ಉತ್ತರ'
                        : '🎉 Spot On! Correct Answer'
                      : isKn
                        ? '💡 ಸರಿಯಾದ ಕಾನೂನು ಮಾಹಿತಿ:'
                        : '💡 Here is the legal truth:'}
                  </span>
                  <span className="text-[11px] font-semibold text-gold-300">{currentCard.citation}</span>
                </div>
                <p className="text-xs sm:text-sm text-ivory/95 leading-relaxed">
                  {isKn ? currentCard.truthKn : currentCard.truthEn}
                </p>
                <button
                  type="button"
                  onClick={handleNextCard}
                  className="px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs sm:text-sm font-bold transition shadow"
                >
                  {isKn ? 'ಮುಂದಿನ ಪ್ರಶ್ನೆ →' : 'Next Statement →'}
                </button>
              </div>
            )}
          </div>

          {/* Right: Live Scoreboard & Quick Controls */}
          <div className="lg:col-span-4 lg:sticky lg:top-20 surface-panel p-5 sm:p-6 space-y-4">
            <h4 className="flex items-center gap-2 text-sm sm:text-base font-bold text-gold-300 border-b border-gold-500/20 pb-3">
              <Trophy className="w-4 h-4 text-gold-400" />
              {isKn ? 'ಲೈವ್ ಸ್ಕೋರ್‌ಬೋರ್ಡ್' : 'Live Scoreboard'}
            </h4>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-3 rounded-xl bg-navy-950/70 border border-emerald-500/25">
                <div className="text-xl font-extrabold text-emerald-300">{score}</div>
                <div className="text-[11px] text-slateMuted mt-0.5">{isKn ? 'ಸರಿ ಉತ್ತರ' : 'Correct'}</div>
              </div>
              <div className="p-3 rounded-xl bg-navy-950/70 border border-amber-500/25">
                <div className="text-xl font-extrabold text-amber-300 flex items-center justify-center gap-1">
                  <Flame className="w-4 h-4" />
                  {streak}
                </div>
                <div className="text-[11px] text-slateMuted mt-0.5">{isKn ? 'ಪ್ರಸ್ತುತ ಸ್ಟ್ರೀಕ್' : 'Streak'}</div>
              </div>
              <div className="p-3 rounded-xl bg-navy-950/70 border border-gold-500/25">
                <div className="text-lg font-extrabold text-gold-300 flex items-center justify-center gap-1">
                  <Target className="w-4 h-4" />
                  {accuracy}%
                </div>
                <div className="text-[11px] text-slateMuted mt-0.5">{isKn ? 'ನಿಖರತೆ' : 'Accuracy'}</div>
              </div>
              <div className="p-3 rounded-xl bg-navy-950/70 border border-gold-500/25">
                <div className="text-lg font-extrabold text-ivory">{bestStreak}</div>
                <div className="text-[11px] text-slateMuted mt-0.5">{isKn ? 'ಗರಿಷ್ಠ ಸ್ಟ್ರೀಕ್' : 'Best Streak'}</div>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={handleRandomCard}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gold-500/15 hover:bg-gold-500/25 border border-gold-500/35 text-gold-200 text-xs font-bold transition"
              >
                <Shuffle className="w-3.5 h-3.5" />
                {isKn ? 'ಯಾದೃಚ್ಛಿಕ ಪ್ರಶ್ನೆ (Shuffle)' : 'Random Card (Shuffle)'}
              </button>
              <button
                type="button"
                onClick={handleResetGame}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy-950/80 hover:bg-navy-800 border border-gold-500/20 text-slateMuted hover:text-ivory text-xs font-semibold transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {isKn ? 'ಸ್ಕೋರ್ ಮರುಪ್ರಾರಂಭಿಸಿ' : 'Reset Scoreboard'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="surface-panel p-4 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slateMuted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isKn ? 'ವಿಷಯ ಹುಡುಕಿ (ಉದಾ: FIR, ಖಾತಾ, ಚೆಕ್, RTI)...' : 'Search myths (e.g., FIR, Khata, Cheque, RTI)...'}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-navy-950/85 border border-gold-500/25 text-xs text-ivory focus:outline-none focus:border-gold-400"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {MYTH_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold border transition ${
                    category === c.id
                      ? 'bg-gold-500 text-navy-950 border-gold-300'
                      : 'bg-navy-950/75 text-ivory/80 border-gold-500/20'
                  }`}
                >
                  {isKn ? c.kn : c.en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3.5">
            {filteredMyths.map((m) => (
              <div key={m.id} className="surface-panel p-4 space-y-2">
                <div className="flex items-center justify-between gap-2 text-[10.5px]">
                  <span
                    className={`px-2 py-0.5 rounded-full font-bold ${
                      m.isFact
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-rose-500/20 text-rose-300'
                    }`}
                  >
                    {m.isFact ? (isKn ? 'ಸತ್ಯ (FACT)' : 'FACT') : isKn ? 'ಮಿಥ್ಯೆ (MYTH)' : 'MYTH'}
                  </span>
                  <span className="text-gold-300 font-semibold">{m.citation}</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-ivory">
                  {isKn ? m.statementKn : m.statementEn}
                </p>
                <p className="text-xs text-slateMuted leading-relaxed">
                  {isKn ? m.truthKn : m.truthEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}