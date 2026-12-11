import { SeasonSliderProfile } from '../gameplaySliders';

/**
 * Kobe Era slider presets. League benchmarks from Basketball-Reference league averages.
 * Same 0–100 scale as the Jordan Era presets so values stay comparable across eras.
 */
export const KOBE_SLIDER_PROFILES: SeasonSliderProfile[] = [
  {
    seasonId: '2003-04',
    label: '2003–04 Season',
    shortLabel: '03–04',
    nbaBenchmarks: {
      ppg: '93.4',
      pace: '90.1',
      gameSpeed: '44 / 100',
      threePa: '14.9',
      threePct: '34.7%',
      fta: '24.2',
    },
    eraRuleNote:
      'One of the lowest-scoring seasons of the shot-clock era: physical half-court defense (Pistons, Spurs), hand-checking still legal and slow 90.1 pace. Keep game speed low and help defense high.',
    sliders: [
      {
        category: 'Shooting',
        sliderName: '3PT Attempt Tendency (CPU / Sim)',
        value: '42 / 100',
        deltaNote: '+1 vs 01–02',
        effect: 'Keeps league volume near 14.9 3PA per game.',
      },
      {
        category: 'Shooting',
        sliderName: '3PT Success (User / CPU)',
        value: '49 / 100',
        effect: 'Matches 34.7% league three-point accuracy.',
      },
      {
        category: 'Shooting',
        sliderName: 'Mid-Range Attempt & Success',
        value: '62 / 48',
        effect: 'Rewards Kobe, Pierce, Rip Hamilton and T-Mac pull-ups against packed paints.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Game Speed / Player Speed',
        value: '44 / 50',
        deltaNote: 'Era Low',
        effect: 'Grinding half-court tempo with few easy transition baskets.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Post Play / Close Shot Tendency',
        value: '62 / 100',
        effect: 'Feeds Shaq, Duncan, Garnett, Yao and Brand on the block.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Sim Pace / Fast Break Frequency',
        value: '42 / 45',
        effect: 'Matches ~90.1 possessions and 93.4 points per game.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Shooting Foul / Contact Frequency',
        value: '51 / 52',
        effect: 'Produces ~24 FTA per game.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'On-Ball Contact / Hand-Check',
        value: '62 / 100',
        deltaNote: 'Hand-check legal',
        effect: 'Lets defenders ride ball handlers on the perimeter, as before the 2004 rule change.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Help Defense & Zone Rotations',
        value: '68 / 100',
        effect: 'Models elite team defenses (DET, SAS, IND) rotating behind the ball.',
      },
    ],
  },
  {
    seasonId: '2004-05',
    label: '2004–05 Season',
    shortLabel: '04–05',
    nbaBenchmarks: {
      ppg: '97.2',
      pace: '90.9',
      gameSpeed: '48 / 100',
      threePa: '15.8',
      threePct: '35.6%',
      fta: '26.1',
    },
    eraRuleNote:
      'RULE CHANGE: the NBA cracks down on hand-checking and perimeter contact. Scoring jumps nearly 4 points, free throws rise and the “Seven Seconds or Less” Suns push the pace.',
    sliders: [
      {
        category: 'Shooting',
        sliderName: '3PT Attempt Tendency (CPU / Sim)',
        value: '45 / 100',
        deltaNote: '+3 vs 03–04',
        effect: 'Raises volume to ~15.8 3PA per game, led by Phoenix.',
      },
      {
        category: 'Shooting',
        sliderName: '3PT Success (User / CPU)',
        value: '51 / 100',
        effect: 'Matches 35.6% league accuracy as shooters get cleaner looks.',
      },
      {
        category: 'Shooting',
        sliderName: 'Mid-Range Attempt & Success',
        value: '60 / 51',
        effect: 'Guards attack more freely without hand-checks.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Game Speed / Player Speed',
        value: '48 / 52',
        deltaNote: '+4 vs 03–04',
        effect: 'A quicker rhythm as perimeter players get open space.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Post Play / Close Shot Tendency',
        value: '58 / 100',
        effect: 'Slightly less post-up volume as drive-and-kick offenses grow.',
      },
      {
        category: 'Offense & Pace',
        sliderName: 'Sim Pace / Fast Break Frequency',
        value: '46 / 52',
        effect: 'Matches ~90.9 pace and 97.2 PPG; Phoenix runs far above average.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Shooting Foul / Contact Frequency',
        value: '56 / 56',
        deltaNote: '+5 vs 03–04',
        effect: 'Produces ~26 FTA per game under the new contact rules.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'On-Ball Contact / Hand-Check',
        value: '44 / 100',
        deltaNote: 'Hand-check banned',
        effect: 'Lower perimeter contact so guards like Nash, Wade and Arenas can turn the corner.',
      },
      {
        category: 'Defense & Physicality',
        sliderName: 'Help Defense & Zone Rotations',
        value: '64 / 100',
        effect: 'Defenses lean on help schemes once on-ball contact is restricted.',
      },
    ],
  },
];
