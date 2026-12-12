import { HistoricalSigning } from '../types/nba';

/**
 * Major free-agent signings for the Jordan Era (1991–2002).
 * Dates from Basketball-Reference transaction logs.
 */
export const JORDAN_SIGNINGS: HistoricalSigning[] = [
  // =========================================================================
  // 1991-92 SEASON
  // =========================================================================
  {
    id: 'j-fa-ajohnson-hou-92',
    playerId: 'avery-johnson',
    date: '1992-01-10',
    displayDate: 'Jan 10, 1992',
    season: '1991-92',
    fromTeamId: 'SAS',
    toTeamId: 'HOU',
    kind: 'free-agent',
    significance: 'Notable',
    summary:
      'Waived by San Antonio in December 1991, the point guard signed with Houston on January 10, 1992 and finished the season as a Rockets backup (49 games).',
    nba2kExecutionNote:
      'Release Avery Johnson from San Antonio, then sign him to Houston from the free-agent pool.',
  },

  // =========================================================================
  // 1993-94 SEASON
  // =========================================================================
  {
    id: 'j-fa-kerr-chi-93',
    playerId: 'steve-kerr',
    date: '1993-09-29',
    displayDate: 'Sep 29, 1993',
    season: '1993-94',
    fromTeamId: 'ORL',
    toTeamId: 'CHI',
    kind: 'free-agent',
    significance: 'Notable',
    summary:
      'The sharpshooter signed a one-year minimum deal with Chicago after a brief stint in Orlando. He would hit the title-winning shot in the 1997 Finals.',
    nba2kExecutionNote:
      'Sign Steve Kerr to Chicago from the free-agent pool. If he is on Orlando, release him first.',
  },
  {
    id: 'j-fa-acgreen-phx-93',
    playerId: 'ac-green',
    date: '1993-09-28',
    displayDate: 'Sep 28, 1993',
    season: '1993-94',
    fromTeamId: 'LAL',
    toTeamId: 'PHX',
    kind: 'free-agent',
    significance: 'Notable',
    summary:
      'The iron man joined Charles Barkley’s Suns as a free agent after nine seasons with the Lakers.',
    nba2kExecutionNote: 'Sign A.C. Green to Phoenix from the free-agent pool.',
  },

  // =========================================================================
  // 1994-95 SEASON
  // =========================================================================
  {
    id: 'j-fa-grant-orl-94',
    playerId: 'horace-grant',
    date: '1994-09-19',
    displayDate: 'Sep 19, 1994',
    season: '1994-95',
    fromTeamId: 'CHI',
    toTeamId: 'ORL',
    kind: 'free-agent',
    significance: 'Blockbuster',
    summary:
      'Grant left the Bulls during Jordan\'s first retirement and joined Shaq and Penny in Orlando, helping the Magic reach the 1995 NBA Finals.',
    nba2kExecutionNote:
      'Sign Horace Grant to Orlando. Release him from Chicago first if still on their roster.',
  },
  {
    id: 'j-fa-harper-chi-94',
    playerId: 'ron-harper',
    date: '1994-09-15',
    displayDate: 'Sep 15, 1994',
    season: '1994-95',
    fromTeamId: 'LAC',
    toTeamId: 'CHI',
    kind: 'free-agent',
    significance: 'Major',
    summary:
      'Harper reinvented himself as a defensive guard with Chicago. He would start alongside Jordan for three straight championships (1996–98).',
    nba2kExecutionNote: 'Sign Ron Harper to the Bulls from the free-agent pool.',
  },
  {
    id: 'j-fa-wilkins-bos-94',
    playerId: 'dominique-wilkins',
    date: '1994-07-25',
    displayDate: 'Jul 25, 1994',
    season: '1994-95',
    fromTeamId: 'LAC',
    toTeamId: 'BOS',
    kind: 'free-agent',
    significance: 'Major',
    summary:
      'The Human Highlight Film signed with the Celtics after half a season with the Clippers. He averaged 17.8 PPG in his only full Boston season.',
    nba2kExecutionNote:
      'Sign Dominique Wilkins to Boston. He was traded from ATL to LAC mid-1993-94, so release him from wherever he is.',
  },
  {
    id: 'j-fa-parish-cha-94',
    playerId: 'robert-parish',
    date: '1994-08-04',
    displayDate: 'Aug 4, 1994',
    season: '1994-95',
    fromTeamId: 'BOS',
    toTeamId: 'CHA',
    kind: 'free-agent',
    significance: 'Notable',
    summary:
      'The Chief left Boston after 14 seasons and joined the Hornets at age 41, extending his record for most NBA seasons played.',
    nba2kExecutionNote: 'Sign Robert Parish to Charlotte from the free-agent pool.',
  },

  // =========================================================================
  // 1995-96 SEASON
  // =========================================================================
  {
    id: 'j-fa-sabonis-por-95',
    playerId: 'arvydas-sabonis',
    date: '1995-07-01',
    displayDate: 'Jul 1, 1995',
    season: '1995-96',
    fromTeamId: null,
    toTeamId: 'POR',
    kind: 'international',
    significance: 'Major',
    summary:
      'The Lithuanian legend finally arrived in the NBA at age 30 after years of Soviet-era restrictions and injuries. He averaged 14.5 PPG and 8.1 RPG as a rookie.',
    nba2kExecutionNote:
      'Add Sabonis to Portland (he may need to be created as a custom player if not in your draft class files).',
  },
  {
    id: 'j-fa-barros-bos-95',
    playerId: 'dana-barros',
    date: '1995-09-22',
    displayDate: 'Sep 22, 1995',
    season: '1995-96',
    fromTeamId: 'PHI',
    toTeamId: 'BOS',
    kind: 'free-agent',
    significance: 'Notable',
    summary:
      'Barros signed with Boston after an All-Star 1994-95 season with the 76ers (20.6 PPG), though he would settle into a backup role.',
    nba2kExecutionNote: 'Sign Dana Barros to Boston from the free-agent pool.',
  },
  {
    id: 'j-fa-magic-lal-96',
    playerId: 'magic-johnson',
    date: '1996-01-29',
    displayDate: 'Jan 29, 1996',
    season: '1995-96',
    fromTeamId: null,
    toTeamId: 'LAL',
    kind: 'comeback',
    significance: 'Blockbuster',
    summary:
      'Magic returned to the Lakers at age 36, four years after his HIV retirement. He played 32 games, mostly at power forward, averaging 14.6 PPG.',
    nba2kExecutionNote:
      'Sign Magic Johnson back to the Lakers from the free-agent pool mid-season (January 1996). Use Release to stash him again after the season ends.',
  },

  // =========================================================================
  // 1996-97 SEASON
  // =========================================================================
  {
    id: 'j-fa-shaq-lal-96',
    playerId: 'shaquille-oneal',
    date: '1996-07-18',
    displayDate: 'Jul 18, 1996',
    season: '1996-97',
    fromTeamId: 'ORL',
    toTeamId: 'LAL',
    kind: 'free-agent',
    significance: 'Blockbuster',
    contract: '7 years, $121 million',
    summary:
      'The biggest free-agent signing of the 1990s. Shaq left Orlando for Los Angeles, beginning the Lakers dynasty that would win three titles in a row (2000–02).',
    nba2kExecutionNote:
      'Release Shaq from Orlando and sign him to the Lakers. This is the defining move of the era.',
  },
  {
    id: 'j-fa-mutombo-atl-96',
    playerId: 'dikembe-mutombo',
    date: '1996-07-15',
    displayDate: 'Jul 15, 1996',
    season: '1996-97',
    fromTeamId: 'DEN',
    toTeamId: 'ATL',
    kind: 'free-agent',
    significance: 'Major',
    contract: '5 years, $55 million',
    summary:
      'Mutombo left Denver for Atlanta, where he won back-to-back Defensive Player of the Year awards (1997, 1998) and anchored the Hawks defense.',
    nba2kExecutionNote: 'Release Mutombo from Denver and sign him to Atlanta.',
  },
  {
    id: 'j-fa-houston-nyk-96',
    playerId: 'allan-houston',
    date: '1996-07-14',
    displayDate: 'Jul 14, 1996',
    season: '1996-97',
    fromTeamId: 'DET',
    toTeamId: 'NYK',
    kind: 'free-agent',
    significance: 'Major',
    contract: '7 years, $56 million',
    summary:
      'Houston left Detroit for New York, becoming the Knicks\' leading scorer and a two-time All-Star. His famous buzzer-beater eliminated Miami in the 1999 Playoffs.',
    nba2kExecutionNote: 'Release Allan Houston from Detroit and sign him to the Knicks.',
  },
  {
    id: 'j-fa-kanderson-por-96',
    playerId: 'kenny-anderson',
    date: '1996-07-23',
    displayDate: 'Jul 23, 1996',
    season: '1996-97',
    fromTeamId: 'CHA',
    toTeamId: 'POR',
    kind: 'free-agent',
    significance: 'Notable',
    summary:
      'Anderson signed with Portland after one season in Charlotte, taking over at point guard for the Trail Blazers.',
    nba2kExecutionNote: 'Sign Kenny Anderson to Portland from the free-agent pool.',
  },

  // =========================================================================
  // 1997-98 SEASON
  // =========================================================================
  {
    id: 'j-fa-fox-lal-97',
    playerId: 'rick-fox',
    date: '1997-08-28',
    displayDate: 'Aug 28, 1997',
    season: '1997-98',
    fromTeamId: 'BOS',
    toTeamId: 'LAL',
    kind: 'free-agent',
    significance: 'Major',
    summary:
      'Fox left Boston to join Shaq\'s Lakers, becoming a key starter on three championship teams (2000–02).',
    nba2kExecutionNote: 'Sign Rick Fox to the Lakers from the free-agent pool.',
  },
  {
    id: 'j-fa-bgrant-por-97',
    playerId: 'brian-grant',
    date: '1997-08-23',
    displayDate: 'Aug 23, 1997',
    season: '1997-98',
    fromTeamId: 'SAC',
    toTeamId: 'POR',
    kind: 'free-agent',
    significance: 'Notable',
    summary:
      'The energetic power forward signed with Portland after four solid seasons in Sacramento.',
    nba2kExecutionNote:
      'Sign Brian Grant to Portland from the free-agent pool.',
  },
  {
    id: 'j-fa-wesley-cha-97',
    playerId: 'david-wesley',
    date: '1997-07-15',
    displayDate: 'Jul 15, 1997',
    season: '1997-98',
    fromTeamId: 'BOS',
    toTeamId: 'CHA',
    kind: 'free-agent',
    significance: 'Notable',
    contract: '7 years, $20 million',
    summary:
      'Wesley left Boston for Charlotte, where he would spend seven-plus seasons as the starting point guard alongside franchise players.',
    nba2kExecutionNote: 'Sign David Wesley to Charlotte from the free-agent pool.',
  },

  // =========================================================================
  // 1999-00 SEASON (Post-lockout)
  // =========================================================================
  {
    id: 'j-fa-harper-lal-99',
    playerId: 'ron-harper',
    date: '1999-10-13',
    displayDate: 'Oct 13, 1999',
    season: '1999-00',
    fromTeamId: 'CHI',
    toTeamId: 'LAL',
    kind: 'free-agent',
    significance: 'Major',
    summary:
      'Harper reunited with Phil Jackson in Los Angeles after five championship seasons in Chicago, adding veteran presence to the young Shaq-Kobe Lakers.',
    nba2kExecutionNote: 'Sign Ron Harper to the Lakers from the free-agent pool.',
  },
  {
    id: 'j-fa-schrempf-por-99',
    playerId: 'detlef-schrempf',
    date: '1999-08-02',
    displayDate: 'Aug 2, 1999',
    season: '1999-00',
    fromTeamId: 'SEA',
    toTeamId: 'POR',
    kind: 'free-agent',
    significance: 'Notable',
    summary:
      'The two-time All-Star signed with Portland after five seasons with Seattle, joining a deep Blazers roster chasing the Lakers.',
    nba2kExecutionNote: 'Sign Detlef Schrempf to Portland from the free-agent pool.',
  },

  // =========================================================================
  // 2000-01 SEASON
  // =========================================================================
  {
    id: 'j-fa-tmac-orl-00',
    playerId: 'tracy-mcgrady',
    date: '2000-08-03',
    displayDate: 'Aug 3, 2000',
    season: '2000-01',
    fromTeamId: 'TOR',
    toTeamId: 'ORL',
    kind: 'free-agent',
    significance: 'Blockbuster',
    contract: '7 years, $93 million (sign-and-trade)',
    summary:
      'T-Mac left Toronto for Orlando in a sign-and-trade, becoming the Magic\'s franchise player. He won back-to-back scoring titles (2003, 2004).',
    nba2kExecutionNote:
      'Release T-Mac from Toronto and sign him to Orlando. The Raptors received a future first-round pick in return.',
  },
  {
    id: 'j-fa-ghill-orl-00',
    playerId: 'grant-hill',
    date: '2000-08-03',
    displayDate: 'Aug 3, 2000',
    season: '2000-01',
    fromTeamId: 'DET',
    toTeamId: 'ORL',
    kind: 'free-agent',
    significance: 'Major',
    contract: '7 years, $93 million (sign-and-trade)',
    summary:
      'Hill left Detroit for Orlando alongside T-Mac, but a devastating ankle injury limited him to just 4 games in his first season.',
    nba2kExecutionNote:
      'Release Grant Hill from Detroit and sign him to Orlando. Detroit received Ben Wallace and Chucky Atkins in the sign-and-trade.',
  },

  // =========================================================================
  // 2001-02 SEASON
  // =========================================================================
  {
    id: 'j-fa-jordan-was-01',
    playerId: 'michael-jordan',
    date: '2001-09-25',
    displayDate: 'Sep 25, 2001',
    season: '2001-02',
    fromTeamId: null,
    toTeamId: 'WAS',
    kind: 'comeback',
    significance: 'Blockbuster',
    summary:
      'Jordan came out of his second retirement at age 38, signing with the Wizards. He averaged 22.9 PPG, proving he could still compete at the highest level.',
    nba2kExecutionNote:
      'Sign Michael Jordan to Washington from the free-agent pool. If he is retired, restore him first from the retired list.',
  },
  {
    id: 'j-fa-bowen-sas-01',
    playerId: 'bruce-bowen',
    date: '2001-07-18',
    displayDate: 'Jul 18, 2001',
    season: '2001-02',
    fromTeamId: 'MIA',
    toTeamId: 'SAS',
    kind: 'free-agent',
    significance: 'Notable',
    summary:
      'Bowen signed with San Antonio and immediately became one of the league’s elite perimeter defenders, earning five All-Defensive First Team selections.',
    nba2kExecutionNote: 'Sign Bruce Bowen to the Spurs from the free-agent pool.',
  },
];
