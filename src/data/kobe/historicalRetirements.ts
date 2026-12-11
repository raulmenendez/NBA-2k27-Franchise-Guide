import { HistoricalRetirement } from '../../types/nba';

/**
 * NBA 2K27 Kobe Era historical retirements — 2003–04 and 2004–05 (phase 1).
 * Retirements announced after the 2004 Finals are filed under 2004–05, the
 * season they affect.
 */
export const KOBE_RETIREMENTS: HistoricalRetirement[] = [
  // =========================================================================
  // 2003–04 SEASON
  // =========================================================================
  {
    id: 'k-ret-2004-glen-rice',
    playerId: 'glen-rice',
    date: '2004-01-16',
    displayDate: 'Jan 16, 2004',
    season: '2003-04',
    teamId: 'LAC',
    tier: 'All-Star',
    summary:
      'The three-time All-Star and 2000 champion was waived by the Clippers in January 2004 after 18 games and never played in the NBA again.',
    nba2kExecutionNote: 'Release Glen Rice from the Clippers in mid-January, or Mark Retired here to drop him from your live rosters.',
  },

  // =========================================================================
  // 2004–05 SEASON (includes the 2004 offseason)
  // =========================================================================
  {
    id: 'k-ret-2004-horace-grant',
    playerId: 'horace-grant',
    date: '2004-07-01',
    displayDate: 'Summer 2004',
    season: '2004-05',
    teamId: 'LAL',
    tier: 'All-Star',
    summary: 'The four-time champion closed a 17-year career after the 2003–04 Lakers season.',
    nba2kExecutionNote: 'Check League History in the 2004 offseason; retire him manually if MyNBA keeps him active.',
  },
  {
    id: 'k-ret-2004-mark-jackson',
    playerId: 'mark-jackson',
    date: '2004-07-01',
    displayDate: 'Summer 2004',
    season: '2004-05',
    teamId: 'HOU',
    tier: 'All-Star',
    summary:
      'The 1988 Rookie of the Year played his final NBA games with Houston in 2003–04 and left the league second on the all-time assists list.',
    nba2kExecutionNote: 'Let his Houston contract expire, then Mark Retired before 2004–05 free agency.',
  },
  {
    id: 'k-ret-2004-rick-fox',
    playerId: 'rick-fox',
    date: '2004-09-30',
    displayDate: 'Sep 30, 2004',
    season: '2004-05',
    teamId: 'BOS',
    tier: 'Veteran',
    summary: 'Traded back to Boston in the Gary Payton deal, the three-time Lakers champion retired instead of reporting.',
    nba2kExecutionNote: 'Execute the Aug 6, 2004 Payton trade first, then Mark Retired.',
  },
  {
    id: 'k-ret-2004-scottie-pippen',
    playerId: 'scottie-pippen',
    date: '2004-10-05',
    displayDate: 'Oct 5, 2004',
    season: '2004-05',
    teamId: 'CHI',
    tier: 'Legend',
    summary:
      'The six-time champion retired from the Bulls on Oct 5, 2004 after an injury-shortened return to Chicago in 2003–04.',
    nba2kExecutionNote: 'Retire Pippen before the 2004–05 opener, or skip to keep him as a veteran mentor in an alternate timeline.',
  },
  {
    id: 'k-ret-2004-avery-johnson',
    playerId: 'avery-johnson',
    date: '2004-10-28',
    displayDate: 'Oct 28, 2004',
    season: '2004-05',
    teamId: 'DAL',
    tier: 'Veteran',
    summary:
      'Signed by Dallas as a player-coach in September 2004, the “Little General” retired a month later to become Don Nelson’s lead assistant.',
    nba2kExecutionNote: 'Execute his Sep 30, 2004 signing with Dallas first (Signings tab), then Mark Retired before the 2004–05 opener.',
  },
  {
    id: 'k-ret-2005-karl-malone',
    playerId: 'karl-malone',
    date: '2005-02-13',
    displayDate: 'Feb 13, 2005',
    season: '2004-05',
    teamId: 'LAL',
    tier: 'Legend',
    summary:
      'The two-time MVP never played after the 2004 Finals and formally retired on Feb 13, 2005, second on the all-time scoring list.',
    nba2kExecutionNote: 'Leave Malone unsigned in 2004 free agency, then Mark Retired (or retire him earlier to free the roster spot).',
  },
  {
    id: 'k-ret-2005-reggie-miller',
    playerId: 'reggie-miller',
    date: '2005-05-19',
    displayDate: 'May 19, 2005',
    season: '2004-05',
    teamId: 'IND',
    tier: 'Legend',
    summary:
      'Indiana’s icon announced in February 2005 that it would be his final season and played his last game in the 2005 second round against Detroit.',
    nba2kExecutionNote: 'Mark Retired after the 2005 playoffs; set his retirement likelihood high in the offseason if MyNBA keeps him.',
  },
];
