import { Sparkles } from 'lucide-react';
import type { Lang } from '../i18n/config';
import { requestProPassView } from '../navigationHistory';
import { useProPassEntitlement } from '../hooks/useProPassEntitlement';

export function ProUpgradeButton({
  lang,
  className = ''
}: {
  lang: Lang;
  className?: string;
}) {
  const hasProPass = useProPassEntitlement();
  if (hasProPass) return null;

  return (
    <button
      type="button"
      onClick={requestProPassView}
      aria-label={lang === 'kn' ? 'Pro ₹99 ವಿವರ ಮತ್ತು ಪಾವತಿ ತೆರೆಯಿರಿ' : 'View and purchase Pro ₹99'}
      className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 transition-colors hover:bg-amber-500/15 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60 dark:text-amber-200 ${className}`}
    >
      <Sparkles className="h-3.5 w-3.5" />
      Pro ₹99
    </button>
  );
}
