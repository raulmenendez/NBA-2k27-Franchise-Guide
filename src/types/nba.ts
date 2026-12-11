export type Conference = 'East' | 'West';

export type Division = 'Atlantic' | 'Central' | 'Midwest' | 'Pacific';

export type SeasonId =
  | '1991-92'
  | '1992-offseason'
  | '1992-93'
  | '1993-94'
  | '1994-95'
  | '1995-96'
  | '1996-97'
  | '1997-98'
  | '1998-99'
  | '1999-00'
  | '2000-01'
  | '2001-02';

export type TradeSignificance = 'Blockbuster' | 'Major' | 'Notable';

export type TradeDecisionStatus = 'pending' | 'executed' | 'skipped';

export interface Team {
  id: string; // e.g., 'CHI', 'PHX', 'TOR'
  city: string;
  name: string;
  conference: Conference;
  division: Division;
  primaryColor: string;
  secondaryColor: string;
  expansionSeason?: SeasonId; // Present for 1995 expansion teams (TOR, VAN)
}

export interface Player {
  id: string;
  name: string;
  pos: 'PG' | 'SG' | 'SF' | 'PF' | 'C';
  jersey: string;
  originTeamId: string; // 1991-92 2K27 starting team or later draft/expansion team
  entrySeason: SeasonId; // '1991-92' for 2K27 Jordan Era start, later for draftees
  isStarter?: boolean; // True for authentic 1991-92 starting 5
  missingInDefault2K?: boolean; // True for Barkley & Reggie Miller (no default likeness rights)
  roleNote?: string;
}

export interface TradeLeg {
  receivingTeamId: string;
  playersIn: string[]; // Player IDs received by this team
  picksIn: string[]; // Draft picks / cash / rights descriptions
}

export interface HistoricalTrade {
  id: string;
  date: string; // YYYY-MM-DD for chronological sorting
  displayDate: string; // e.g., "Oct 2, 1995"
  season: SeasonId;
  title: string;
  significance: TradeSignificance;
  teamsInvolved: string[];
  legs: TradeLeg[];
  historicalImpact: string;
  nba2kExecutionNote: string;
  preTipoff1992?: boolean; // True for summer 1992 trades already reflected on 92-93 opening night
}

export interface CustomTrade {
  id: string;
  createdAt: string;
  displayDate: string;
  season: SeasonId;
  title: string;
  teamsInvolved: string[];
  legs: TradeLeg[];
  note: string;
  basedOnHistoricalTradeId?: string;
}

export interface LeagueLedgerState {
  activeSeason: SeasonId;
  decisions: Record<string, TradeDecisionStatus>; // historicalTradeId -> status
  decisionTimestamps: Record<string, string>;
  customTrades: CustomTrade[];
  customPlayers?: Player[];
  usingCustomBaseRoster?: boolean;
  includePreTipoffTrades: boolean; // If user starts in June 1992 offseason instead of Oct 1992
}

export interface RosterPlayerEntry {
  player: Player;
  status: 'original-2k27' | 'acquired-via-trade' | 'drafted-later';
  acquiredFromTeamId?: string;
  acquiredTradeTitle?: string;
  acquiredDate?: string;
}

export interface DepartedPlayerEntry {
  player: Player;
  tradedToTeamId: string;
  tradeTitle: string;
  tradeDate: string;
}

export interface TeamRosterSnapshot {
  team: Team;
  activePlayers: RosterPlayerEntry[];
  departedPlayers: DepartedPlayerEntry[];
  draftPicksAcquired: string[];
}
