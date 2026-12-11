import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import { ERA, SEASONS, TEAM_MAP } from './data/era';
import { SeasonId } from './types/nba';

/**
 * Era-accurate team identities. Each entry applies from `from` onward (in the
 * active era's season order) until a later entry for the same team replaces it.
 * Only colours and names: no logos are bundled with the app.
 */
interface IdentityChange {
  teamId: string;
  from: SeasonId;
  primary: string;
  secondary: string;
  city?: string;
  name?: string;
}

const IDENTITY_CHANGES: IdentityChange[] = [
  // ---- Jordan Era (1991–2002) ----
  // Opening-night 1991–92 looks that differ from the modern defaults
  { teamId: 'SAC', from: '1991-92', primary: '#D21033', secondary: '#1D428A' }, // red & blue until 1994
  { teamId: 'MIL', from: '1991-92', primary: '#00471B', secondary: '#C8102E' }, // green & red until 1993
  { teamId: 'DEN', from: '1991-92', primary: '#1D5DB8', secondary: '#FDB927' }, // rainbow-skyline era until 1993
  { teamId: 'TOR', from: '1995-96', primary: '#5B2B82', secondary: '#CE1141' }, // purple, red & black
  // Rebrands
  { teamId: 'MIL', from: '1993-94', primary: '#00471B', secondary: '#702F8A' }, // green & purple
  { teamId: 'DEN', from: '1993-94', primary: '#0E2240', secondary: '#FEC524' }, // navy, gold & red
  { teamId: 'SAC', from: '1994-95', primary: '#5A2D81', secondary: '#63727A' }, // purple & silver
  { teamId: 'CLE', from: '1994-95', primary: '#00539B', secondary: '#111111' }, // blue, black & orange
  { teamId: 'HOU', from: '1995-96', primary: '#002B5C', secondary: '#CE1141' }, // navy, red & silver
  { teamId: 'SEA', from: '1995-96', primary: '#00653A', secondary: '#B5121B' }, // green, red & bronze
  { teamId: 'DET', from: '1996-97', primary: '#006E6E', secondary: '#7A1F2B' }, // teal & burgundy
  { teamId: 'UTA', from: '1996-97', primary: '#3E2680', secondary: '#B87333' }, // purple & copper
  { teamId: 'WAS', from: '1997-98', primary: '#002B5C', secondary: '#B88A3C', name: 'Wizards' }, // Bullets → Wizards
  { teamId: 'GSW', from: '1997-98', primary: '#0B2265', secondary: '#F15A29' }, // navy & orange
  { teamId: 'NJN', from: '1997-98', primary: '#002A60', secondary: '#8A8D8F' }, // navy, red & silver
  { teamId: 'PHI', from: '1997-98', primary: '#111111', secondary: '#C8102E' }, // black, red & gold
  { teamId: 'DET', from: '2001-02', primary: '#C8102E', secondary: '#1D42BA' }, // back to red & blue
  { teamId: 'DAL', from: '2001-02', primary: '#00538C', secondary: '#B8C4CA' }, // blue & silver
  { teamId: 'SEA', from: '2001-02', primary: '#00653A', secondary: '#FFC200' }, // green & gold again
];

export interface TeamLook {
  id: string;
  city: string;
  name: string;
  primary: string;
  secondary: string;
  logo?: string;
}

const LOGO_KEY = 'team-crest-images-v1';
const MAX_LOGO_PX = 128;

function loadLogos(): Record<string, string> {
  try {
    const raw = localStorage.getItem(LOGO_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function saveLogos(logos: Record<string, string>) {
  try {
    localStorage.setItem(LOGO_KEY, JSON.stringify(logos));
    return true;
  } catch {
    return false;
  }
}

/** Shrinks an image file to a small square PNG data URL so it fits in local storage. */
export function fileToCrestDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, MAX_LOGO_PX / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = MAX_LOGO_PX;
      canvas.height = MAX_LOGO_PX;
      const ctx = canvas.getContext('2d');
      if (!ctx) return reject(new Error('canvas'));
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, (MAX_LOGO_PX - w) / 2, (MAX_LOGO_PX - h) / 2, w, h);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('image'));
    };
    img.src = url;
  });
}

interface TeamLookValue {
  season?: SeasonId;
  getLook: (teamId: string, atSeason?: SeasonId) => TeamLook | null;
  fullName: (teamId: string) => string;
  hasCustomLogo: (teamId: string) => boolean;
  setLogo: (teamId: string, dataUrl: string) => boolean;
  clearLogo: (teamId: string) => void;
}

const TeamLookContext = createContext<TeamLookValue | null>(null);

function seasonIndex(season: SeasonId) {
  return SEASONS.findIndex((s) => s.id === season);
}

export function resolveIdentity(teamId: string, season: SeasonId) {
  const team = TEAM_MAP[teamId];
  if (!team) return null;
  const current = seasonIndex(season);
  let look = { primary: team.primaryColor, secondary: team.secondaryColor, city: team.city, name: team.name };
  if (current < 0) return look;
  let best = -1;
  for (const c of IDENTITY_CHANGES) {
    if (c.teamId !== teamId) continue;
    const idx = seasonIndex(c.from);
    if (idx < 0 || idx > current || idx < best) continue;
    best = idx;
    look = { primary: c.primary, secondary: c.secondary, city: c.city ?? team.city, name: c.name ?? team.name };
  }
  return look;
}

/** "City Name" as the team was known in a given season of the active era. */
export function teamFullName(teamId: string, season: SeasonId): string {
  const look = resolveIdentity(teamId, season);
  return look ? `${look.city} ${look.name}` : teamId;
}

export function TeamLookProvider({ season, children }: { season: SeasonId; children: ReactNode }) {
  const [logos, setLogos] = useState<Record<string, string>>(loadLogos);
  const prefix = `${ERA.id}:`;

  const getLook = useCallback(
    (teamId: string, atSeason?: SeasonId): TeamLook | null => {
      const identity = resolveIdentity(teamId, atSeason ?? season);
      if (!identity) return null;
      return { id: teamId, ...identity, logo: logos[prefix + teamId] };
    },
    [season, logos, prefix]
  );

  const value = useMemo<TeamLookValue>(
    () => ({
      season,
      getLook,
      fullName: (teamId) => teamFullName(teamId, season),
      hasCustomLogo: (teamId) => Boolean(logos[prefix + teamId]),
      setLogo: (teamId, dataUrl) => {
        const next = { ...logos, [prefix + teamId]: dataUrl };
        if (!saveLogos(next)) return false;
        setLogos(next);
        return true;
      },
      clearLogo: (teamId) => {
        const next = { ...logos };
        delete next[prefix + teamId];
        saveLogos(next);
        setLogos(next);
      },
    }),
    [getLook, logos, prefix, season]
  );

  return <TeamLookContext.Provider value={value}>{children}</TeamLookContext.Provider>;
}

export function useTeamLook(): TeamLookValue {
  const ctx = useContext(TeamLookContext);
  if (ctx) return ctx;
  return {
    getLook: (teamId) => {
      const team = TEAM_MAP[teamId];
      return team
        ? { id: teamId, city: team.city, name: team.name, primary: team.primaryColor, secondary: team.secondaryColor }
        : null;
    },
    fullName: (teamId) => {
      const team = TEAM_MAP[teamId];
      return team ? `${team.city} ${team.name}` : teamId;
    },
    hasCustomLogo: () => false,
    setLogo: () => false,
    clearLogo: () => undefined,
  };
}
