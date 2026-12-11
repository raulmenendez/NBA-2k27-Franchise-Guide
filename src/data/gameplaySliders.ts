import { SeasonId } from '../types/nba';

export interface SliderSetting {
  category: 'Shooting' | 'Offense & Pace' | 'Defense & Physicality';
  sliderName: string;
  value: string; // e.g. "20 / 100"
  deltaNote?: string;
  effect: string;
}

export interface SeasonSliderProfile {
  seasonId: SeasonId;
  label: string;
  shortLabel: string;
  nbaBenchmarks: {
    ppg: string;
    pace: string;
    gameSpeed: string;
    threePa: string;
    threePct: string;
    fta: string;
  };
  eraRuleNote: string;
  sliders: SliderSetting[];
}

export const SEASON_SLIDER_PROFILES: SeasonSliderProfile[] = [
  {
    seasonId: '1991-92',
    label: '1991–92 Season',
    shortLabel: '91–92',
    nbaBenchmarks: {
      ppg: '105.3',
      pace: '96.6',
      gameSpeed: '52 / 100',
      threePa: '7.6',
      threePct: '33.1%',
      fta: '26.7',
    },
    eraRuleNote:
      'Early-90s transition and paint-dominant basketball. Teams take under 8 threes per game—keep 3PT tendency low, game speed brisk (52), and mid-range/post usage high.',
    sliders: [
      {
        category: 'Shooting',
        sliderName: '3PT Attempt Tendency (CPU / Sim)',
        value: '20 / 100',
        effect: 'Keeps league volume near ~7–9 3PA per game instead of modern 35+.',
      },
      {
        category: 'Shooting',
        sliderName: '3PT Success (User / CPU)',
        value: '47 / 100',
        effect: 'Reflects 33.1% league accuracy with specialists still dangerous.',
      },
      {
        category: 'Shooting',
        sliderName: 'Mid-Range Attempt & Success',
        value: '68 / 52',
        effect: 'Powers Jordan, Bird, Dumars, and Mullin pull-up mid-range offense.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Game Speed / Player Speed',
        value: '52 / 50',
        effect: 'Crisp early-90s up-and-down court rhythm without arcade sprint speed.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Sim Pace / Fast Break Frequency',
        value: '56 / 58',
        effect: 'Matches up-tempo early-90s transition (PHX, GSW, POR, CHI).',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Post Play / Close Shot Tendency',
        value: '66 / 100',
        effect: 'Feeds Ewing, Olajuwon, Robinson, Daugherty, and Malone on the block.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Shooting Foul / Contact Frequency',
        value: '56 / 60',
        effect: 'Produces ~27 FTA per game with physical paint collisions.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'On-Ball Contest / Help Rotation',
        value: '54 / 46',
        effect: 'Honors illegal-defense rules—less zone help, more 1-on-1 isolation.',
      },
    ],
  },
  {
    seasonId: '1992-93',
    label: '1992–93 Season',
    shortLabel: '92–93',
    nbaBenchmarks: {
      ppg: '105.3',
      pace: '96.8',
      gameSpeed: '52 / 100',
      threePa: '9.0',
      threePct: '33.6%',
      fta: '27.7',
    },
    eraRuleNote:
      'High-scoring Suns/Bulls/Knicks campaign with peak free-throw volume (27.7 FTA/G), brisk 96.8 pace, and slightly rising perimeter shooting.',
    sliders: [
      {
        category: 'Shooting',
        sliderName: '3PT Attempt Tendency (CPU / Sim)',
        value: '24 / 100',
        deltaNote: '+4 vs 91–92',
        effect: 'Bumps league 3PA toward ~9 per game (Dan Majerle, Reggie Miller, Mark Price).',
      },
      {
        category: 'Shooting',
        sliderName: '3PT Success (User / CPU)',
        value: '48 / 100',
        effect: 'Maintains ~33.6% league-wide three-point efficiency.',
      },
      {
        category: 'Shooting',
        sliderName: 'Mid-Range Attempt & Success',
        value: '66 / 52',
        effect: 'Balances Barkley, Jordan, and Wilkins face-up scoring.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Game Speed / Player Speed',
        value: '52 / 50',
        effect: 'Maintains the fast 1993 rhythm (highest pace of the decade at 96.8).',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Sim Pace / Fast Break Frequency',
        value: '56 / 57',
        effect: 'Supports fast Suns/SuperSonics/Warriors tempo.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Post Play / Close Shot Tendency',
        value: '66 / 100',
        effect: 'Shaq’s rookie arrival plus Olajuwon/Ewing paint dominance.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Shooting Foul / Contact Frequency',
        value: '56 / 60',
        deltaNote: 'Era Peak',
        effect: 'Replicates physical 1993 whistle and high free-throw totals.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'On-Ball Contest / Help Rotation',
        value: '55 / 47',
        effect: 'Strong physical perimeter defense without modern switching zones.',
      },
    ],
  },
  {
    seasonId: '1993-94',
    label: '1993–94 Season',
    shortLabel: '93–94',
    nbaBenchmarks: {
      ppg: '101.5',
      pace: '95.1',
      gameSpeed: '49 / 100',
      threePa: '9.9',
      threePct: '33.3%',
      fta: '26.6',
    },
    eraRuleNote:
      'Scoring drops nearly 4 PPG as half-court defense tightens across the league (Rockets vs. Knicks Finals era). Step Game Speed down slightly to 49.',
    sliders: [
      {
        category: 'Shooting',
        sliderName: '3PT Attempt Tendency (CPU / Sim)',
        value: '26 / 100',
        deltaNote: '+2 vs 92–93',
        effect: 'Reflects ~10 3PA/G as 4-out spacing around centers begins.',
      },
      {
        category: 'Shooting',
        sliderName: '3PT Success (User / CPU)',
        value: '47 / 100',
        effect: 'Keeps accuracy around 33.3% under tighter perimeter closeouts.',
      },
      {
        category: 'Shooting',
        sliderName: 'Mid-Range Attempt & Success',
        value: '64 / 50',
        effect: 'Slightly lower efficiency as half-court defenses stiffen.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Game Speed / Player Speed',
        value: '49 / 50',
        deltaNote: '-3 Speed vs 92–93',
        effect: 'Shifts court rhythm toward more deliberate half-court sets.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Sim Pace / Fast Break Frequency',
        value: '52 / 52',
        deltaNote: 'Slower Tempo',
        effect: 'Slows possessions into half-court sets (~95.1 pace).',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Post Play / Close Shot Tendency',
        value: '68 / 100',
        effect: 'Peak big-man era: Olajuwon, Robinson, Ewing, Shaq.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Shooting Foul / Contact Frequency',
        value: '56 / 58',
        effect: 'Allows heavy hand-checking with ~26.6 FTA/G.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'On-Ball Contest / Defensive Awareness',
        value: '58 / 56',
        effect: 'Brings scoring averages down toward 101 PPG.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Inside Shot Contest',
        value: '60 / 58',
        effect: 'Tougher interior contests as Olajuwon, Ewing and Robinson anchor half-court defenses.',
      },
    ],
  },
  {
    seasonId: '1994-95',
    label: '1994–95 Season',
    shortLabel: '94–95',
    nbaBenchmarks: {
      ppg: '101.4',
      pace: '92.9',
      gameSpeed: '48 / 100',
      threePa: '15.3',
      threePct: '35.9%',
      fta: '27.1',
    },
    eraRuleNote:
      'RULE CHANGE: NBA shortens the 3-point line to a uniform 22 feet! League 3PA explodes by +54% overnight (9.9 → 15.3) while pace slows to 92.9.',
    sliders: [
      {
        category: 'Shooting',
        sliderName: '3PT Attempt Tendency (CPU / Sim)',
        value: '42 / 100',
        deltaNote: '+16 Jump (22 ft line)',
        effect: 'Essential boost so teams fire ~15 threes per game (HOU, ORL, IND).',
      },
      {
        category: 'Shooting',
        sliderName: '3PT Success (User / CPU)',
        value: '54 / 100',
        deltaNote: '+7 vs 93–94',
        effect: 'Models the easier shortened 22-foot arc (35.9% league accuracy).',
      },
      {
        category: 'Shooting',
        sliderName: 'Mid-Range Attempt & Success',
        value: '56 / 50',
        effect: 'Deep two-pointers convert into three-pointers with the shorter line.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Game Speed / Player Speed',
        value: '48 / 50',
        effect: 'Steady half-court rhythm as teams set up inside-out post kicks.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Sim Pace / Fast Break Frequency',
        value: '48 / 48',
        effect: 'Matches slower 92.9 pace while keeping PPG near 101.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Post Play / Inside-Out Spacing',
        value: '65 / 100',
        effect: 'Centers kick out to open 22-foot shooters (Hakeem + Rocket shooters).',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Shooting Foul / Contact Frequency',
        value: '57 / 58',
        effect: 'Maintains physical paint play and ~27.1 FTA/G.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'On-Ball Contest / Defensive Awareness',
        value: '57 / 55',
        effect: 'Balances elite inside-out spacing.',
      },
    ],
  },
  {
    seasonId: '1995-96',
    label: '1995–96 Season',
    shortLabel: '95–96',
    nbaBenchmarks: {
      ppg: '99.5',
      pace: '91.8',
      gameSpeed: '47 / 100',
      threePa: '16.0',
      threePct: '36.7%',
      fta: '26.4',
    },
    eraRuleNote:
      'Shortened 22 ft 3PT line Year 2 (72–10 Bulls, 64–18 Sonics). Highest 3P% of the decade (36.7%) with methodical 91.8 half-court tempo.',
    sliders: [
      {
        category: 'Shooting',
        sliderName: '3PT Attempt Tendency (CPU / Sim)',
        value: '44 / 100',
        deltaNote: 'Shortened 22 ft line',
        effect: 'Sustains ~16 3PA/G (Steve Kerr, Dennis Scott, Tim Legler).',
      },
      {
        category: 'Shooting',
        sliderName: '3PT Success (User / CPU)',
        value: '55 / 100',
        deltaNote: 'Era Peak 36.7%',
        effect: 'Hits the 36.7% league-wide three-point accuracy mark.',
      },
      {
        category: 'Shooting',
        sliderName: 'Mid-Range Attempt & Success',
        value: '56 / 50',
        effect: 'Balanced around Jordan/Pippen/Payton half-court midrange.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Game Speed / Player Speed',
        value: '47 / 50',
        effect: 'Methodical triangle/half-court cadence that keeps 2K realistic.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Sim Pace / Fast Break Frequency',
        value: '46 / 46',
        effect: 'Reflects deliberate 91.8 pace and sub-100 PPG scoring.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Post Play / Close Shot Tendency',
        value: '64 / 100',
        effect: 'Maintains strong post touches for Shaq, Hakeem, Malone, Ewing.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Shooting Foul / Contact Frequency',
        value: '56 / 57',
        effect: 'Keeps FTA near ~26.4 per game.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'On-Ball Contest / Steal & Passing Lanes',
        value: '59 / 56',
        effect: 'Captures Chicago/Seattle trapping perimeter defense.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Offensive Consistency',
        value: '48 / 50',
        effect: 'Slightly streakier offense keeps league scoring below 100 PPG.',
      },
    ],
  },
  {
    seasonId: '1996-97',
    label: '1996–97 Season',
    shortLabel: '96–97',
    nbaBenchmarks: {
      ppg: '96.9',
      pace: '90.1',
      gameSpeed: '45 / 100',
      threePa: '16.8',
      threePct: '36.0%',
      fta: '25.3',
    },
    eraRuleNote:
      'Final season of the shortened 22 ft 3PT line. Peak 90s three-point volume (16.8 3PA/G) combined with slower, physical 90.1 pace (Game Speed 45).',
    sliders: [
      {
        category: 'Shooting',
        sliderName: '3PT Attempt Tendency (CPU / Sim)',
        value: '46 / 100',
        deltaNote: '90s Peak Volume',
        effect: 'Highest 3PA of the entire Jordan Era (~16.8 per game).',
      },
      {
        category: 'Shooting',
        sliderName: '3PT Success (User / CPU)',
        value: '53 / 100',
        effect: 'Maintains ~36.0% accuracy before the line moves back in 1997–98.',
      },
      {
        category: 'Shooting',
        sliderName: 'Mid-Range Attempt & Success',
        value: '56 / 49',
        effect: 'Slightly tougher midrange scoring as defenses pack the lane.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Game Speed / Player Speed',
        value: '45 / 49',
        deltaNote: 'Half-Court Grind',
        effect: 'Slows played gameplay rhythm to match 90.1 possessions per game.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Sim Pace / Fast Break Frequency',
        value: '44 / 44',
        effect: 'Brings pace down to ~90.1 and scoring to ~96.9 PPG.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Post Play / Close Shot Tendency',
        value: '63 / 100',
        effect: 'Utah, Houston, Lakers, and Heat half-court post play.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Shooting Foul / Contact Frequency',
        value: '54 / 56',
        effect: 'Lower FTA (~25.3) with physical playoff-style whistles.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'On-Ball Contest / Defensive Awareness',
        value: '60 / 57',
        effect: 'Reflects Heat/Knicks/Bulls gritty half-court defense.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Help Defense',
        value: '62 / 60',
        effect: 'Stronger rotations for the slow, physical 90.1-pace half-court game.',
      },
    ],
  },
  {
    seasonId: '1997-98',
    label: '1997–98 Season',
    shortLabel: '97–98',
    nbaBenchmarks: {
      ppg: '95.6',
      pace: '90.3',
      gameSpeed: '45 / 100',
      threePa: '12.7',
      threePct: '34.6%',
      fta: '26.3',
    },
    eraRuleNote:
      'RULE CHANGE: NBA moves the 3PT line BACK to 23\'9" (22\' corners). 3PA drops sharply from 16.8 down to 12.7 per game; Last Dance half-court grind.',
    sliders: [
      {
        category: 'Shooting',
        sliderName: '3PT Attempt Tendency (CPU / Sim)',
        value: '34 / 100',
        deltaNote: '-12 Drop (Line Restored)',
        effect: 'Pulls 3PA back down to ~12.7 per game after 3PT arc moves back.',
      },
      {
        category: 'Shooting',
        sliderName: '3PT Success (User / CPU)',
        value: '50 / 100',
        deltaNote: '-3 vs 96–97',
        effect: 'Lowers accuracy to ~34.6% from full regulation distance.',
      },
      {
        category: 'Shooting',
        sliderName: 'Mid-Range Attempt & Success',
        value: '64 / 49',
        effect: 'Long 2s return as players step inside the deeper 3PT line.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Game Speed / Player Speed',
        value: '45 / 49',
        effect: 'Keeps the heavy, shot-clock-working Last Dance playoff feel.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Sim Pace / Fast Break Frequency',
        value: '44 / 44',
        effect: 'Maintains deliberate ~90.3 pace.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Post Play / Close Shot Tendency',
        value: '65 / 100',
        effect: 'Heavy post-ups (Duncan, Shaq, Malone, Jordan fadeaways).',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Shooting Foul / Contact Frequency',
        value: '56 / 57',
        effect: 'Matches ~26.3 FTA/G.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'On-Ball Contest / Defensive Awareness',
        value: '60 / 58',
        effect: 'Keeps scoring averages around 95.6 PPG.',
      },
    ],
  },
  {
    seasonId: '1998-99',
    label: '1998–99 Season',
    shortLabel: '98–99',
    nbaBenchmarks: {
      ppg: '91.6',
      pace: '88.9',
      gameSpeed: '43 / 100',
      threePa: '13.2',
      threePct: '33.9%',
      fta: '25.8',
    },
    eraRuleNote:
      '50-game lockout season. Lowest scoring (91.6 PPG), slowest pace (88.9), lowest Game Speed (43), and lowest FG% (43.7%) of the entire era.',
    sliders: [
      {
        category: 'Shooting',
        sliderName: '3PT Attempt Tendency (CPU / Sim)',
        value: '35 / 100',
        effect: 'Keeps 3PA near ~13.2 per game.',
      },
      {
        category: 'Shooting',
        sliderName: '3PT Success (User / CPU)',
        value: '46 / 100',
        effect: 'Reflects rusty lockout shooting (33.9% 3P%).',
      },
      {
        category: 'Shooting',
        sliderName: 'Mid-Range & Inside Shot Success',
        value: '46 / 47',
        deltaNote: 'Era Low Efficiency',
        effect: 'Brings FG% down toward ~43.7% and scoring near 91.6 PPG.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Game Speed / Player Speed',
        value: '43 / 48',
        deltaNote: 'Slowest Era Rhythm',
        effect: 'Recreates heavy legs and grinding half-court possessions in 1999.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Sim Pace / Fast Break Frequency',
        value: '40 / 42',
        deltaNote: 'Slowest Era Pace',
        effect: 'Recreates Spurs/Knicks low-possession half-court battles.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Stamina / Fatigue Rate',
        value: '55 / 52',
        effect: 'Simulates condensed 50-game lockout schedule fatigue.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Shooting Foul / Contact Frequency',
        value: '55 / 56',
        effect: 'Matches ~25.8 FTA/G.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Shot Contest / Help Defense',
        value: '62 / 58',
        effect: 'Elite rim protection (Duncan, Robinson, Mourning, Mutombo).',
      },
    ],
  },
  {
    seasonId: '1999-00',
    label: '1999–00 Season',
    shortLabel: '99–00',
    nbaBenchmarks: {
      ppg: '97.5',
      pace: '93.1',
      gameSpeed: '49 / 100',
      threePa: '13.7',
      threePct: '35.3%',
      fta: '25.3',
    },
    eraRuleNote:
      'Pace rebounds (+4 possessions/G) and on-court rhythm speeds back up (Game Speed 49) with Sacramento, Dallas, and Shaq/Kobe Lakers.',
    sliders: [
      {
        category: 'Shooting',
        sliderName: '3PT Attempt Tendency (CPU / Sim)',
        value: '36 / 100',
        effect: 'Produces ~13.7 3PA/G (Miller, Allen, Stojaković, Houston).',
      },
      {
        category: 'Shooting',
        sliderName: '3PT Success (User / CPU)',
        value: '50 / 100',
        effect: 'Restores 3P% to ~35.3%.',
      },
      {
        category: 'Shooting',
        sliderName: 'Mid-Range Attempt & Success',
        value: '62 / 50',
        effect: 'Iso-wing pull-up era (Kobe, Iverson, Carter, McGrady).',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Game Speed / Player Speed',
        value: '49 / 51',
        deltaNote: '+6 Speed Rebound',
        effect: 'Restores fluid athleticism and transition flow after the lockout.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Sim Pace / Fast Break Frequency',
        value: '48 / 50',
        deltaNote: '+8 Pace Rebound',
        effect: 'Reflects faster ~93.1 pace and ~97.5 PPG.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Post Play / Close Shot Tendency',
        value: '64 / 100',
        effect: 'Peak Shaq MVP dominance inside the paint.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Shooting Foul / Contact Frequency',
        value: '54 / 56',
        effect: 'Keeps FTA near ~25.3 per game (Hack-a-Shaq era begins).',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'On-Ball Contest / Defensive Awareness',
        value: '57 / 55',
        effect: 'Balanced perimeter coverage.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Attack the Basket',
        value: '58 / 52',
        effect: 'More drives and transition attacks as pace rebounds (Sacramento, Dallas, Shaq/Kobe Lakers).',
      },
    ],
  },
  {
    seasonId: '2000-01',
    label: '2000–01 Season',
    shortLabel: '00–01',
    nbaBenchmarks: {
      ppg: '94.8',
      pace: '91.3',
      gameSpeed: '47 / 100',
      threePa: '13.7',
      threePct: '35.4%',
      fta: '24.9',
    },
    eraRuleNote:
      'Iso-ball zenith (Iverson MVP, Vince Carter, Kobe/Shaq 15–1 Playoffs). Scoring tightens again with explosive guards attacking set half-court defenses.',
    sliders: [
      {
        category: 'Shooting',
        sliderName: '3PT Attempt Tendency (CPU / Sim)',
        value: '36 / 100',
        effect: 'Steady at ~13.7 3PA/G.',
      },
      {
        category: 'Shooting',
        sliderName: '3PT Success (User / CPU)',
        value: '50 / 100',
        effect: 'Maintains ~35.4% league three-point shooting.',
      },
      {
        category: 'Shooting',
        sliderName: 'Mid-Range & Driving Tendency',
        value: '62 / 60',
        effect: 'Models high-volume guard/wing isolation attacks.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Game Speed / Player Speed',
        value: '47 / 50',
        effect: 'Slightly tighter overall game tempo while keeping star guards quick.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Sim Pace / Fast Break Frequency',
        value: '45 / 47',
        effect: 'Matches ~91.3 pace and ~94.8 PPG.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Post Play / Close Shot Tendency',
        value: '62 / 100',
        effect: 'Shaq, Duncan, Webber, and Garnett half-court touches.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Shooting Foul / Contact Frequency',
        value: '52 / 54',
        effect: 'Matches ~24.9 FTA/G.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Help Defense / Block Tendency',
        value: '56 / 55',
        effect: 'Rewards Mutombo, Ratliff, Shaq, and Camby rim defense.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'On-Ball Contest',
        value: '60 / 58',
        effect: 'Physical perimeter contact against isolation scorers (Iverson, Vince Carter, Kobe).',
      },
    ],
  },
  {
    seasonId: '2001-02',
    label: '2001–02 Season',
    shortLabel: '01–02',
    nbaBenchmarks: {
      ppg: '95.5',
      pace: '90.7',
      gameSpeed: '46 / 100',
      threePa: '14.7',
      threePct: '35.4%',
      fta: '23.8',
    },
    eraRuleNote:
      'RULE CHANGE: NBA eliminates illegal defense and legalizes Zone Defense! Raise Help Defense & 3PT Attempts as teams read zones at a deliberate 46 Game Speed.',
    sliders: [
      {
        category: 'Shooting',
        sliderName: '3PT Attempt Tendency (CPU / Sim)',
        value: '40 / 100',
        deltaNote: '+4 vs 00–01 (Zone Era)',
        effect: 'Teams shoot ~14.7 3PA/G to punish legalized zone coverage.',
      },
      {
        category: 'Shooting',
        sliderName: '3PT Success (User / CPU)',
        value: '50 / 100',
        effect: 'Maintains ~35.4% three-point efficiency.',
      },
      {
        category: 'Shooting',
        sliderName: 'Mid-Range Attempt & Success',
        value: '60 / 49',
        effect: 'Tougher contested mid-range shots against zoning bigs.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Game Speed / Player Speed',
        value: '46 / 50',
        effect: 'Deliberate half-court reads against zones, balanced by Kings/Nets breaks.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Ball Movement / Pass Tendency',
        value: '58 / 100',
        effect: 'Models Princeton/motion offenses (SAC Kings, NJN Nets, DAL).',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Sim Pace / Fast Break Frequency',
        value: '44 / 47',
        effect: 'Matches ~90.7 pace and ~95.5 PPG.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Shooting Foul / Contact Frequency',
        value: '50 / 52',
        deltaNote: 'Era Low FTA',
        effect: 'Reflects the decade-low 23.8 FTA/G.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Help Defense & Zone Rotations',
        value: '65 / 60',
        deltaNote: 'Zone Legalized',
        effect: 'Enables strong weak-side help and paint shading introduced in 2001–02.',
      },
    ],
  },
];
