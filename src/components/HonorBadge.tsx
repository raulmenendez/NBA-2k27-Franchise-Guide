import { Star } from 'lucide-react';
import { getPlayerHonor } from '../data/playerHonors';
import { usePrefs } from '../i18n/PreferencesContext';

/** Gold chip next to a player's name: "★ Legend" (NBA 75) or "HOF" (Hall of Fame). */
export function HonorBadge({ playerId }: { playerId: string }) {
  const { t } = usePrefs();
  const honor = getPlayerHonor(playerId);
  if (!honor) return null;

  if (honor === 'legend') {
    return (
      <span
        title={t('NBA 75th Anniversary Team')}
        className="inline-flex items-center gap-0.5 shrink-0 px-1.5 py-px rounded-full bg-amber-600 text-white text-[10.5px] font-bold leading-4 tracking-wide whitespace-nowrap"
      >
        <Star className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
        {t('Legend')}
      </span>
    );
  }

  return (
    <span
      title={t('Hall of Fame')}
      className="inline-flex items-center shrink-0 px-1.5 rounded-full border border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-400/70 text-[10.5px] font-bold leading-4 tracking-wider whitespace-nowrap"
    >
      HOF
    </span>
  );
}
