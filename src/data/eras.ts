import { HistoricalRetirement, HistoricalSigning, HistoricalTrade, Player, SeasonId, Team } from '../types/nba';
import { SEASON_SLIDER_PROFILES as JORDAN_SLIDERS, SeasonSliderProfile } from './gameplaySliders';
import { HISTORICAL_RETIREMENTS as JORDAN_RETIREMENTS } from './historicalRetirements';
import { HISTORICAL_TRADES as JORDAN_TRADES } from './historicalTrades';
import { KOBE_SLIDER_PROFILES } from './kobe/gameplaySliders';
import { KOBE_RETIREMENTS } from './kobe/historicalRetirements';
import { KOBE_SIGNINGS } from './kobe/historicalSignings';
import { KOBE_TRADES } from './kobe/historicalTrades';
import { KOBE_PLAYER_MAP, KOBE_PLAYERS_DATABASE } from './kobe/rosters2003';
import { KOBE_SEASONS, KOBE_TEAM_MAP, KOBE_TEAMS } from './kobe/teams2003';
import { PLAYER_MAP as JORDAN_PLAYER_MAP, PLAYERS_DATABASE as JORDAN_PLAYERS } from './rosters1992';
import { SEASONS as JORDAN_SEASONS, TEAM_MAP as JORDAN_TEAM_MAP, TEAMS_1992 } from './teams1992';

export type EraId = 'jordan' | 'kobe';

export type SeasonMeta = { id: SeasonId; label: string; shortLabel: string; eraNote: string };

/**
 * Everything that changes from one era to another. All text is the English source;
 * components pass it through t() so the Spanish dictionary translates it.
 */
export interface EraMeta {
  id: EraId;
  name: string; // "Jordan Era"
  range: string; // "1991–2002"
  startSeason: SeasonId;
  startLabel: string; // "1991–92"
  endLabel: string; // "2001–02"
  storageKey: string;
  legacyStorageKeys: string[];
  /** Seasons whose trades/retirements are already researched. Others show "in preparation". */
  readySeasons: SeasonId[] | 'all';
  /** Seasons whose free-agent signings are already researched. */
  signingsReadySeasons: SeasonId[] | 'all';
  rosters: {
    kicker: string;
    title: string;
    blurb: string;
    defaultRole: string;
  };
  guide: {
    step1Label: string;
    step1Title: string;
    step1Body: string;
    teamControlValue: string;
    rulesWhy: string;
    partBTitle: string;
    partBRange: string;
    partBSteps: { label: string; title: string; body: string }[];
    resources: { label: string; body: string }[];
    turningPoints: string;
    retireStep1: string;
    retireStep2: string;
    extraNote: { label: string; body: string };
  };
}

export interface EraDataset {
  meta: EraMeta;
  seasons: SeasonMeta[];
  teams: Team[];
  teamMap: Record<string, Team>;
  players: Player[];
  playerMap: Record<string, Player>;
  trades: HistoricalTrade[];
  retirements: HistoricalRetirement[];
  signings: HistoricalSigning[];
  sliders: SeasonSliderProfile[];
}

const JORDAN: EraDataset = {
  meta: {
    id: 'jordan',
    name: 'Jordan Era',
    range: '1991–2002',
    startSeason: '1991-92',
    startLabel: '1991–92',
    endLabel: '2001–02',
    storageKey: 'jordan-era-trade-ledger-v3',
    legacyStorageKeys: ['jordan-era-trade-ledger-v2', 'jordan-era-trade-ledger-v1'],
    readySeasons: 'all',
    signingsReadySeasons: [],
    rosters: {
      kicker: 'NBA 2K27 Custom 1991–92 Start · Full Stars Included (27 Teams)',
      title: '2K27 Jordan Era Starting Rosters',
      blurb:
        'All 27 teams with Barkley on Philadelphia, Reggie Miller on Indiana, Bird on Boston, and Magic on Los Angeles. Locked as your starting baseline.',
      defaultRole: '1991–92 Custom Starting Roster',
    },
    guide: {
      step1Label: 'Step 1 · Load 1991–92 Roster',
      step1Title: 'Start Clean With All Stars Included',
      step1Body:
        'Load your custom 1991–92 roster (with Charles Barkley on Philadelphia, Reggie Miller on Indiana, Bird on Boston, and Magic on Los Angeles) and leave it unedited. Select all 27 teams so you act as league commissioner.',
      teamControlValue: 'All 27–29 Teams',
      rulesWhy:
        'Control 1995 expansion (TOR/VAN) and rule changes (1994–97 22 ft arc, 2001–02 zone defense) manually instead of random CPU votes.',
      partBTitle: 'B. Custom Rosters & Draft Class Workflow (Huffs Hoops & 2K Share)',
      partBRange: '1991–92 Base · 1992–2001 Drafts',
      partBSteps: [
        {
          label: 'Step 1 · Base vs. Drafts',
          title: 'Load 1991–92 Once, Drafts Yearly',
          body: 'Load your **1991–92 custom roster** only at save creation (**User-Created Rosters**). Each following season, load **Huffs Hoops** 1992, 1993, 1994+ files via **Scouting > Load Draft Class** so real rookies replace generic filler players.',
        },
        {
          label: 'Step 2 · Draft-Night Swaps',
          title: 'Handle Lottery Shifts With Edit & Apply',
          body: 'On draft night, execute marquee rookie swaps (Webber/Penny, Kobe/Divac, Dirk, Vince) using **Trade Override ON**. If MyNBA lottery odds send a prospect to a different franchise, use **Edit & Apply** on that trade card to match your save.',
        },
        {
          label: 'Step 3 · Deep Bench & Stashes',
          title: 'Sync Extra Custom Prospects',
          body: 'Because Huffs Hoops includes second-rounders, international stashes, and undrafted prospects, open any team’s **Team Detail** roster view and click **Add Custom Player** whenever you need an extra player tracked in manual deals.',
        },
      ],
      resources: [
        {
          label: 'Recommended 1991–92 Starting Rosters:',
          body: 'MJWizards / `jd@os` (full CAPs for Barkley & Reggie Miller) · Attention to Detail (ATD simulation sliders & tendencies) · NLSC Forums / Stildo33 (PC cyberface packs) · Player DNA individual imports.',
        },
        {
          label: 'Recommended 1992–2001 Draft Classes:',
          body: 'Huffs Hoops (1992, 1993, 1994+ deep historical classes with filler removed) · TrillyDaGoat / `TrillysRosters` (70+ real prospects per draft year).',
        },
      ],
      turningPoints:
        'Raise 3PT Attempts sharply for `1994–97` (22 ft arc), drop back in `1997–98`, slow speed in `1998–99`, and boost Help/Zone in `2001–02`.',
      retireStep1:
        'Open the **Retirements** tab each season to see who retired in real life (Bird, Magic, Jordan, Isiah, Drexler, Barkley, Ewing). After checking MyNBA’s offseason **League History / Retirements**, click **Mark Retired**—or **Skip** to keep them active.',
      retireStep2:
        'If a star refuses to retire in MyNBA, edit their **Roster > Edit Player > Vitals** age before the offseason so CPU retires them, or release them to Free Agency with a 0-minute rotation. For temporary exits (Jordan 1993, Magic 1991), stash them in Free Agency instead of retiring permanently.',
      extraNote: {
        label: 'Multi-Retirement Stars:',
        body: 'Jordan (1993 & 1999) and Magic (1991 & 1996) are listed at each historical exit so you can simulate their absences and restore them for their comebacks.',
      },
    },
  },
  seasons: JORDAN_SEASONS,
  teams: TEAMS_1992,
  teamMap: JORDAN_TEAM_MAP,
  players: JORDAN_PLAYERS,
  playerMap: JORDAN_PLAYER_MAP,
  trades: JORDAN_TRADES,
  retirements: JORDAN_RETIREMENTS,
  signings: [],
  sliders: JORDAN_SLIDERS,
};

const KOBE: EraDataset = {
  meta: {
    id: 'kobe',
    name: 'Kobe Era',
    range: '2003–2010',
    startSeason: '2003-04',
    startLabel: '2003–04',
    endLabel: '2009–10',
    storageKey: 'kobe-era-trade-ledger-v1',
    legacyStorageKeys: [],
    readySeasons: ['2003-04', '2004-05'],
    signingsReadySeasons: ['2003-04', '2004-05'],
    rosters: {
      kicker: 'NBA 2K27 Kobe Era Start · Official 2003–04 Rosters (29 Teams)',
      title: '2K27 Kobe Era Starting Rosters',
      blurb:
        'All 29 teams on Opening Night 2003: Kobe, Shaq, Malone and Payton in Los Angeles, rookie LeBron in Cleveland and Marbury in Phoenix. Locked as your starting baseline.',
      defaultRole: '2003–04 Opening Night Roster',
    },
    guide: {
      step1Label: 'Step 1 · Load the 2003–04 Kobe Era',
      step1Title: 'Start From the Official Era Rosters',
      step1Body:
        'Start a MyNBA Eras save in the Kobe Era (2003–04 Opening Night) with the official 2K27 rosters and leave them unedited. Select all 29 teams so you act as league commissioner.',
      teamControlValue: 'All 29–30 Teams',
      rulesWhy:
        'Control the 2004 Charlotte Bobcats expansion and rule changes (2004–05 hand-check crackdown) manually instead of random CPU votes.',
      partBTitle: 'B. Draft Classes & Expansion Workflow',
      partBRange: '2003–04 Base · 2004–2009 Drafts',
      partBSteps: [
        {
          label: 'Step 1 · Draft Classes',
          title: 'Keep the Real Rookies Coming',
          body: 'If your Era save uses fictional draft classes, load real 2004–2009 classes from **2K Share** via **Scouting > Load Draft Class** so Howard, Okafor, Paul, Durant and Rose arrive on schedule.',
        },
        {
          label: 'Step 2 · 2004 Expansion Draft',
          title: 'Build the Charlotte Bobcats',
          body: 'Before the 2004 Draft, run the **Expansion Draft** for Charlotte. Then execute the Bobcats expansion card in the **Trades** tab, or use **Edit & Apply** to match the players you picked.',
        },
        {
          label: 'Step 3 · Draft-Night Swaps',
          title: 'Handle Lottery Shifts With Edit & Apply',
          body: 'Execute draft-night deals (Jamison for Devin Harris, Luol Deng, Jameer Nelson) using **Trade Override ON**. If the lottery sends a prospect elsewhere, use **Edit & Apply** on that trade card to match your save.',
        },
      ],
      resources: [
        {
          label: 'Starting Rosters:',
          body: 'Official NBA 2K27 Kobe Era rosters (MyNBA Eras). Install the latest 2K roster update before creating your save.',
        },
        {
          label: 'Free Agency:',
          body: 'Big free-agent moves (Nash to Phoenix, Boozer to Utah) are not trades: let MyNBA free agency play out, or sign them yourself from the free-agent pool.',
        },
      ],
      turningPoints:
        'Keep speed and scoring low in `2003–04`, cut hand-check contact in `2004–05`, and raise pace and 3PT volume step by step toward `2009–10`.',
      retireStep1:
        'Open the **Retirements** tab each season to see who retired in real life (Pippen, Malone, Reggie Miller). After checking MyNBA’s offseason **League History / Retirements**, click **Mark Retired**—or **Skip** to keep them active.',
      retireStep2:
        'If a star refuses to retire in MyNBA, edit their **Roster > Edit Player > Vitals** age before the offseason so CPU retires them, or release them to Free Agency with a 0-minute rotation.',
      extraNote: {
        label: 'Unsigned Veterans:',
        body: 'Some legends (Karl Malone, Mark Jackson) simply never signed again: leave them in free agency or mark them retired before the next season.',
      },
    },
  },
  seasons: KOBE_SEASONS,
  teams: KOBE_TEAMS,
  teamMap: KOBE_TEAM_MAP,
  players: KOBE_PLAYERS_DATABASE,
  playerMap: KOBE_PLAYER_MAP,
  trades: KOBE_TRADES,
  retirements: KOBE_RETIREMENTS,
  signings: KOBE_SIGNINGS,
  sliders: KOBE_SLIDER_PROFILES,
};

export const ERA_DATASETS: Record<EraId, EraDataset> = { jordan: JORDAN, kobe: KOBE };
export const ERA_ORDER: EraId[] = ['jordan', 'kobe'];

export function isSeasonReady(meta: EraMeta, season: SeasonId) {
  return meta.readySeasons === 'all' || meta.readySeasons.includes(season);
}

export function areSigningsReady(meta: EraMeta, season: SeasonId) {
  return meta.signingsReadySeasons === 'all' || meta.signingsReadySeasons.includes(season);
}
