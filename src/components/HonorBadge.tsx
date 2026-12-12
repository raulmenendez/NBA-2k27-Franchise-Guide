import { Star } from 'lucide-react';
import type { Player } from '../types/nba';
import { getPlayerHonor } from '../data/playerHonors';
import { usePrefs } from '../i18n/PreferencesContext';

/**
 * Gold chip next to a player's name: "★ Legend" (NBA 75) or "HOF" (Hall of Fame).
 * On phones the legend chip shrinks to the star so name and badge fit on one line.
 */
export function HonorBadge({ playerId }: { playerId: string }) {
  const { t } = usePrefs();
  const honor = getPlayerHonor(playerId);
  if (!honor) return null;

  if (honor === 'legend') {
    return (
      <span
        title={t('NBA 75th Anniversary Team')}
        aria-label={t('Legend')}
        className="inline-flex items-center gap-0.5 shrink-0 px-1 sm:px-1.5 py-px rounded-full bg-amber-600 text-white text-[10.5px] font-bold leading-4 tracking-wide whitespace-nowrap"
      >
        <Star className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
        <span className="hidden sm:inline">{t('Legend')}</span>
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

/** "Sarunas Marciulionis" -> "S. Marciulionis". Names already starting with initials ("A.C. Green") or single names stay as they are. */
export function shortPlayerName(name: string): string {
  const cut = name.indexOf(' ');
  if (cut <= 0) return name;
  const first = name.slice(0, cut);
  if (first.endsWith('.')) return name;
  return `${first[0]}. ${name.slice(cut + 1)}`;
}

/**
 * Player name followed by its honor badge. On phones the first name is shortened to
 * its initial so name and badge stay on one line; the full name is the tooltip.
 */
export function PlayerNameWithHonor({ player }: { player: Pick<Player, 'id' | 'name'> }) {
  const short = shortPlayerName(player.name);
  return (
    <span className="inline-flex items-center gap-1.5 sm:gap-2 align-middle" title={player.name}>
      <span className="sm:hidden" aria-hidden={short !== player.name || undefined}>{short}</span>
      {short !== player.name && <span className="sr-only sm:hidden">{player.name}</span>}
      <span className="hidden sm:inline">{player.name}</span>
      <HonorBadge playerId={player.id} />
    </span>
  );
}
