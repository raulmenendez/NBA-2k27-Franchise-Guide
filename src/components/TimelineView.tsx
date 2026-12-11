import { ArrowRight, Layers, Sliders, UserMinus, Wrench } from 'lucide-react';
import { ReactNode, useEffect, useState } from 'react';
import { SEASON_SLIDER_PROFILES, SliderSetting } from '../data/gameplaySliders';
import { HISTORICAL_RETIREMENTS } from '../data/historicalRetirements';
import { HISTORICAL_TRADES } from '../data/historicalTrades';
import { PLAYER_MAP } from '../data/rosters1992';
import { SEASONS } from '../data/teams1992';
import { usePrefs } from '../i18n/PreferencesContext';
import { Rich } from '../i18n/Rich';
import { LeagueLedgerState, SeasonId } from '../types/nba';
import { PWAInstallButton } from './PWAInstallButton';

type EraSetupSection = 'all' | 'league' | 'sliders' | 'retirements' | 'roadmap';

interface TimelineViewProps {
  state: LeagueLedgerState;
  onJumpToSeasonQueue: (season: SeasonId) => void;
}

const SECTION_TABS: { id: EraSetupSection; label: string }[] = [
  { id: 'all', label: 'All Sections' },
  { id: 'league', label: '1. League & Drafts' },
  { id: 'sliders', label: '2. Gameplay Sliders' },
  { id: 'retirements', label: '3. Retirements' },
  { id: 'roadmap', label: '4. Season Roadmap' },
];

type Tone = 'off' | 'on' | 'neutral';

const CONTROL_SETTINGS: { menu: string; setting: string; value: string; tone: Tone; why: string }[] = [
  {
    menu: 'Trade',
    setting: 'CPU Trades',
    value: 'OFF',
    tone: 'off',
    why: 'Completely blocks AI-to-AI trades so teams never swap away stars, role players, or draft picks without you.',
  },
  {
    menu: 'Trade',
    setting: 'Trade Override',
    value: 'ON',
    tone: 'on',
    why: 'Forces every historical 2-team or 3-team deal through regardless of AI trade logic or team interest.',
  },
  {
    menu: 'Trade',
    setting: 'Trade Approval',
    value: 'ON',
    tone: 'on',
    why: 'Commissioner safety gate—even if CPU Trades are toggled on later, every proposed trade requires your approval.',
  },
  {
    menu: 'Trade',
    setting: 'Financial Trade Rules',
    value: 'OFF',
    tone: 'neutral',
    why: 'Prevents salary-matching percentages and base-year exceptions from blocking real 1990s contracts and lopsided deals.',
  },
  {
    menu: 'Trade',
    setting: 'Recently Signed / Drafted Locks',
    value: 'OFF',
    tone: 'neutral',
    why: 'Disables 30-day/60-day & Dec 15 waits so draft-night swaps (Webber/Penny, Kobe/Divac) execute immediately.',
  },
  {
    menu: 'Trade',
    setting: 'Stepien Rule',
    value: 'OFF',
    tone: 'neutral',
    why: 'Prevents future consecutive first-round pick restrictions from rejecting multi-pick historical trades.',
  },
  {
    menu: 'Trade',
    setting: 'Trade Deadline',
    value: 'ON (Historical)',
    tone: 'neutral',
    why: 'Keeps February deadlines authentic; temporarily set OFF only if you need to process a missed deal after the deadline.',
  },
  {
    menu: 'Team',
    setting: 'User Team Control',
    value: 'All 27–29 Teams',
    tone: 'neutral',
    why: 'Full commissioner control for trades, releases, and retirements; keep CPU Auto-Manage ON for Lineups/Scouting if desired.',
  },
  {
    menu: 'Rules',
    setting: 'Rule Changes & Expansion',
    value: 'Manual / Approve',
    tone: 'neutral',
    why: 'Control 1995 expansion (TOR/VAN) and rule changes (1994–97 22 ft arc, 2001–02 zone defense) manually instead of random CPU votes.',
  },
];

const TONE_CLASS: Record<Tone, string> = {
  off: 'text-red-700',
  on: 'text-emerald-700',
  neutral: 'text-slate-900',
};

function StepBlock({ step, title, children }: { step: string; title: string; children: ReactNode }) {
  return (
    <div>
      <div className="font-mono text-xs font-semibold text-red-700 mb-1">{step}</div>
      <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{children}</p>
    </div>
  );
}

function SectionHeader({
  num,
  Icon,
  title,
  aside,
}: {
  num: string;
  Icon: typeof Wrench;
  title: string;
  aside?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-red-700 shrink-0" />
        <h2 className="font-display text-base font-semibold text-slate-900">
          <span className="font-condensed text-lg font-bold text-red-700 mr-2">{num}</span>
          {title}
        </h2>
      </div>
      {aside && <span className="text-xs text-slate-500 hidden sm:inline">{aside}</span>}
    </div>
  );
}

export function TimelineView({ state, onJumpToSeasonQueue }: TimelineViewProps) {
  const { t, seasonLabel, seasonShort, eraNote, tradeTitle } = usePrefs();
  const [activeSection, setActiveSection] = useState<EraSetupSection>('all');

  const defaultSliderSeason: SeasonId =
    state.activeSeason === '1992-offseason' ? '1992-93' : state.activeSeason;
  const [selectedSliderSeason, setSelectedSliderSeason] = useState<SeasonId>(defaultSliderSeason);

  useEffect(() => {
    if (state.activeSeason !== '1992-offseason') {
      setSelectedSliderSeason(state.activeSeason);
    } else {
      setSelectedSliderSeason('1992-93');
    }
  }, [state.activeSeason]);

  const activeSliderProfile =
    SEASON_SLIDER_PROFILES.find((p) => p.seasonId === selectedSliderSeason) ??
    SEASON_SLIDER_PROFILES[0];

  const showSection = (section: Exclude<EraSetupSection, 'all'>) =>
    activeSection === 'all' || activeSection === section;

  const categoryLabel = (c: SliderSetting['category']) => t(c);

  const benchmarks = [
    { label: 'NBA Avg PPG', value: activeSliderProfile.nbaBenchmarks.ppg },
    { label: 'League Pace', value: activeSliderProfile.nbaBenchmarks.pace },
    { label: '2K Game Speed', value: activeSliderProfile.nbaBenchmarks.gameSpeed },
    { label: '3PA / Game', value: activeSliderProfile.nbaBenchmarks.threePa, accent: true },
    { label: 'League 3P%', value: activeSliderProfile.nbaBenchmarks.threePct },
    { label: 'FTA / Game', value: activeSliderProfile.nbaBenchmarks.fta },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="text-xs font-medium text-slate-500 mb-1">
              {t('NBA 2K27 MyNBA Jordan Era Blueprint')}
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 text-balance">
              {t('Era Setup & Simulation Guide (1991–2002)')}
            </h1>
            <p className="mt-1 text-sm text-slate-600 max-w-2xl">
              {t('Organized step-by-step from pre-save roster settings and annual draft classes to gameplay sliders, player retirements, and your decade roadmap.')}
            </p>
          </div>
          <div className="shrink-0">
            <PWAInstallButton variant="compact" />
          </div>
        </div>

        {/* Section filter */}
        <div className="scroll-row overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <div
            className="inline-flex sm:flex-wrap gap-1 p-1 bg-slate-100 rounded-md"
            role="tablist"
            aria-label={t('Filter Era Setup sections')}
          >
            {SECTION_TABS.map((tab) => {
              const isSelected = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSection(tab.id)}
                  className={`px-3 py-1.5 min-h-10 sm:min-h-8 rounded text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t(tab.label)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 01 · LEAGUE SETUP & ANNUAL DRAFTS */}
      {showSection('league') && (
        <section className="space-y-3">
          <SectionHeader
            num="01"
            Icon={Wrench}
            title={t('League Settings & Annual Draft Classes')}
            aside={t('Pre-Tipoff & Offseason Prep')}
          />

          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {/* Part A */}
            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  {t('A. MyNBA Settings (Zero Pre-Edit Roster Method)')}
                </h3>
                <span className="text-xs text-slate-500">{t('Set once at save creation')}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-3 border-t border-slate-100">
                <StepBlock step={t('Step 1 · Load 1991–92 Roster')} title={t('Start Clean With All Stars Included')}>
                  {t('Load your custom 1991–92 roster (with Charles Barkley on Philadelphia, Reggie Miller on Indiana, Bird on Boston, and Magic on Los Angeles) and leave it unedited. Select all 27 teams so you act as league commissioner.')}
                </StepBlock>
                <StepBlock step={t('Step 2 · Prevent CPU Chaos')} title={t('Enable Trade Override & Approval')}>
                  <Rich text={t('In **MyNBA Settings > Trade**, turn **Trade Override ON** and **Trade Approval ON** (or turn CPU Trades OFF). This stops AI teams from making random swaps while letting you force exact real-life trades.')} />
                </StepBlock>
                <StepBlock step={t('Step 3 · Execute Season Ledger')} title={t('Follow Trades & Deadlines')}>
                  <Rich text={t('As you sim to each date or trade deadline, check the **Trades** tab. Choose **Mark Executed** for historical accuracy, **Skip** for alternate timelines, or **Edit & Apply** if draft classes shifted.')} />
                </StepBlock>
              </div>

              {/* Control settings */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h4 className="font-display text-xs font-semibold text-slate-900 tracking-wide">
                    {t('Trade & Commissioner Control Settings (Prevent CPU-CPU Trades)')}
                  </h4>
                  <span className="font-mono text-[11px] text-slate-500">MyNBA Settings &gt; Trade / League</span>
                </div>

                {/* Phone: stacked */}
                <ul className="sm:hidden divide-y divide-slate-100 border-y border-slate-100">
                  {CONTROL_SETTINGS.map((row) => (
                    <li key={row.setting} className="py-3">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-medium text-slate-900">
                          {row.setting}
                          <span className="ml-1.5 text-[11px] font-normal text-slate-500">{t(row.menu)}</span>
                        </span>
                        <span className={`font-mono text-xs font-semibold shrink-0 ${TONE_CLASS[row.tone]}`}>
                          {t(row.value)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">{t(row.why)}</p>
                    </li>
                  ))}
                </ul>

                {/* Tablet+: table */}
                <div className="hidden sm:block overflow-x-auto -mx-6 px-6">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500 tracking-wide uppercase">
                        <th className="py-2 pr-3 whitespace-nowrap">{t('Menu')}</th>
                        <th className="py-2 px-3 whitespace-nowrap">{t('MyNBA Setting')}</th>
                        <th className="py-2 px-3 whitespace-nowrap">{t('Recommended Value')}</th>
                        <th className="py-2 pl-3">{t('Why It Keeps Total Control')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {CONTROL_SETTINGS.map((row) => (
                        <tr key={row.setting} className="hover:bg-slate-50/70">
                          <td className="py-2.5 pr-3 text-slate-500 whitespace-nowrap align-top">{t(row.menu)}</td>
                          <td className="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap align-top">{row.setting}</td>
                          <td className={`py-2.5 px-3 font-mono font-semibold whitespace-nowrap align-top ${TONE_CLASS[row.tone]}`}>
                            {t(row.value)}
                          </td>
                          <td className="py-2.5 pl-3 text-slate-600 leading-relaxed align-top">{t(row.why)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Part B */}
            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  {t('B. Custom Rosters & Draft Class Workflow (Huffs Hoops & 2K Share)')}
                </h3>
                <span className="text-xs text-slate-500">{t('1991–92 Base · 1992–2001 Drafts')}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-3 border-t border-slate-100">
                <StepBlock step={t('Step 1 · Base vs. Drafts')} title={t('Load 1991–92 Once, Drafts Yearly')}>
                  <Rich text={t('Load your **1991–92 custom roster** only at save creation (**User-Created Rosters**). Each following season, load **Huffs Hoops** 1992, 1993, 1994+ files via **Scouting > Load Draft Class** so real rookies replace generic filler players.')} />
                </StepBlock>
                <StepBlock step={t('Step 2 · Draft-Night Swaps')} title={t('Handle Lottery Shifts With Edit & Apply')}>
                  <Rich text={t('On draft night, execute marquee rookie swaps (Webber/Penny, Kobe/Divac, Dirk, Vince) using **Trade Override ON**. If MyNBA lottery odds send a prospect to a different franchise, use **Edit & Apply** on that trade card to match your save.')} />
                </StepBlock>
                <StepBlock step={t('Step 3 · Deep Bench & Stashes')} title={t('Sync Extra Custom Prospects')}>
                  <Rich text={t('Because Huffs Hoops includes second-rounders, international stashes, and undrafted prospects, open any team’s **Team Detail** roster view and click **Add Custom Player** whenever you need an extra player tracked in manual deals.')} />
                </StepBlock>
              </div>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600">
                <div>
                  <span className="font-semibold text-slate-800">{t('Recommended 1991–92 Starting Rosters:')}</span>{' '}
                  <Rich text={t('MJWizards / `jd@os` (full CAPs for Barkley & Reggie Miller) · Attention to Detail (ATD simulation sliders & tendencies) · NLSC Forums / Stildo33 (PC cyberface packs) · Player DNA individual imports.')} />
                </div>
                <div>
                  <span className="font-semibold text-slate-800">{t('Recommended 1992–2001 Draft Classes:')}</span>{' '}
                  <Rich text={t('Huffs Hoops (1992, 1993, 1994+ deep historical classes with filler removed) · TrillyDaGoat / `TrillysRosters` (70+ real prospects per draft year).')} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 02 · GAMEPLAY & SIM SLIDERS */}
      {showSection('sliders') && (
        <section className="space-y-3">
          <SectionHeader
            num="02"
            Icon={Sliders}
            title={t('Gameplay & Sim Sliders by Year (1991–2002)')}
            aside={t('0–100 Scale · 12-Min Quarters')}
          />

          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-5">
            <p className="text-xs text-slate-600 max-w-3xl leading-relaxed">
              {t('Tune these NBA 2K27 gameplay and simulation sliders at the start of each season so 3-point attempts, game speed/rhythm, pace, foul calls, and defense reflect real NBA history.')}
            </p>

            {/* Season selector */}
            <div className="scroll-row overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
              <div
                className="inline-flex sm:flex sm:flex-wrap gap-1.5 p-1 bg-slate-100 rounded-md"
                role="tablist"
                aria-label={t('Select season slider preset')}
              >
                {SEASON_SLIDER_PROFILES.map((profile) => {
                  const isSelected = profile.seasonId === activeSliderProfile.seasonId;
                  const isCurrentSimSeason =
                    profile.seasonId ===
                    (state.activeSeason === '1992-offseason' ? '1992-93' : state.activeSeason);
                  return (
                    <button
                      key={profile.seasonId}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedSliderSeason(profile.seasonId)}
                      className={`px-2.5 py-1.5 min-h-10 sm:min-h-8 rounded text-xs font-mono tabular-nums transition-colors whitespace-nowrap cursor-pointer ${
                        isSelected
                          ? 'bg-white text-slate-900 font-semibold shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {profile.shortLabel}
                      {isCurrentSimSeason && <span className="ml-1 text-red-700">●</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Benchmarks */}
            <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 py-3.5 border-y border-slate-100">
              {benchmarks.map((b) => (
                <div key={b.label}>
                  <div className="text-[11px] font-medium text-slate-500">{t(b.label)}</div>
                  <div
                    className={`font-mono text-base sm:text-lg font-semibold tabular-nums ${
                      b.accent ? 'text-red-700' : 'text-slate-900'
                    }`}
                  >
                    {b.value}
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-900">
                {t('{season} focus:', { season: seasonLabel(activeSliderProfile.seasonId) })}
              </span>{' '}
              {activeSliderProfile.eraRuleNote}
            </p>

            {/* Phone: stacked sliders */}
            <ul className="sm:hidden divide-y divide-slate-100 border-y border-slate-100">
              {activeSliderProfile.sliders.map((row) => (
                <li key={row.sliderName} className="py-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-medium text-slate-900">{row.sliderName}</span>
                    <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums shrink-0">
                      {row.value}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-slate-500">{categoryLabel(row.category)}</span>
                    {row.deltaNote && <span className="font-mono font-medium text-red-700">{row.deltaNote}</span>}
                  </div>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{row.effect}</p>
                </li>
              ))}
            </ul>

            {/* Tablet+: table */}
            <div className="hidden sm:block overflow-x-auto -mx-6 px-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500 tracking-wide uppercase">
                    <th className="py-2 pr-3 whitespace-nowrap">{t('Area')}</th>
                    <th className="py-2 px-3 whitespace-nowrap">{t('2K27 Slider')}</th>
                    <th className="py-2 px-3 whitespace-nowrap">{t('Recommended')}</th>
                    <th className="py-2 pl-3">{t('Why / Simulation Impact')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {activeSliderProfile.sliders.map((row) => (
                    <tr key={row.sliderName} className="hover:bg-slate-50/70">
                      <td className="py-2.5 pr-3 text-slate-500 whitespace-nowrap align-top">
                        {categoryLabel(row.category)}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap align-top">
                        {row.sliderName}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap align-top">
                        <span className="font-mono font-semibold text-slate-900 tabular-nums">{row.value}</span>
                        {row.deltaNote && (
                          <span className="ml-2 font-mono text-[11px] font-medium text-red-700">{row.deltaNote}</span>
                        )}
                      </td>
                      <td className="py-2.5 pl-3 text-slate-600 leading-relaxed align-top">{row.effect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-600">
              <div>
                <span className="font-semibold text-slate-800">{t('Quarter Length & Normalization:')}</span>{' '}
                <Rich text={t('Use **12-Min Sim & Played Quarters** (Normalization OFF), or enable **Normalize Played to Sim Minutes** if you play shorter 6–8 min games.')} />
              </div>
              <div>
                <span className="font-semibold text-slate-800">{t('Key Era Turning Points:')}</span>{' '}
                <Rich text={t('Raise 3PT Attempts sharply for `1994–97` (22 ft arc), drop back in `1997–98`, slow speed in `1998–99`, and boost Help/Zone in `2001–02`.')} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 03 · RETIREMENTS WORKFLOW */}
      {showSection('retirements') && (
        <section className="space-y-3">
          <SectionHeader
            num="03"
            Icon={UserMinus}
            title={t('Player Retirements Workflow (Historical & Manual)')}
            aside={t('Reversible Anytime')}
          />

          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StepBlock step={t('Step 1 · Historical Queue')} title={t('Follow Real-Life Departures')}>
                <Rich text={t('Open the **Retirements** tab each season to see who retired in real life (Bird, Magic, Jordan, Isiah, Drexler, Barkley, Ewing). After checking MyNBA’s offseason **League History / Retirements**, click **Mark Retired**—or **Skip** to keep them active.')} />
              </StepBlock>
              <StepBlock step={t('Step 2 · Sync 2K27 Offseasons')} title={t('Force or Delay CPU Retirements')}>
                <Rich text={t('If a star refuses to retire in MyNBA, edit their **Roster > Edit Player > Vitals** age before the offseason so CPU retires them, or release them to Free Agency with a 0-minute rotation. For temporary exits (Jordan 1993, Magic 1991), stash them in Free Agency instead of retiring permanently.')} />
              </StepBlock>
              <StepBlock step={t('Step 3 · Manual Retire & Comebacks')} title={t('Retire or Restore Any Player')}>
                <Rich text={t('In **League Rosters > Live Simulated > Team Detail**, click **Retire** next to any player (including custom additions) to retire them immediately. Click **Restore** in the team’s **Retired From** list—or **Undo** in the Log—for comebacks.')} />
              </StepBlock>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600">
              <div>
                <span className="font-semibold text-slate-800">{t('Locked Starting Baseline:')}</span>{' '}
                <Rich text={t('Retiring players only updates your **Live Simulated** rosters; your **2K27 Start (1991–92)** baseline remains untouched.')} />
              </div>
              <div>
                <span className="font-semibold text-slate-800">{t('Multi-Retirement Stars:')}</span>{' '}
                {t('Jordan (1993 & 1999) and Magic (1991 & 1996) are listed at each historical exit so you can simulate their absences and restore them for their comebacks.')}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 04 · SEASON ROADMAP */}
      {showSection('roadmap') && (
        <section className="space-y-3">
          <SectionHeader
            num="04"
            Icon={Layers}
            title={t('Season-by-Season Trade & Retirement Roadmap')}
            aside="1991–2002"
          />

          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden">
            {SEASONS.map((season) => {
              const seasonTrades = HISTORICAL_TRADES.filter((tr) => tr.season === season.id);
              const executed = seasonTrades.filter((tr) => state.decisions[tr.id] === 'executed').length;
              const skipped = seasonTrades.filter((tr) => state.decisions[tr.id] === 'skipped').length;
              const blockbusters = seasonTrades.filter((tr) => tr.significance === 'Blockbuster');
              const seasonRetirements = HISTORICAL_RETIREMENTS.filter((r) => r.season === season.id);
              const retiredCount = seasonRetirements.filter(
                (r) => state.retirementDecisions?.[r.id] === 'executed'
              ).length;
              const keyRetirements = seasonRetirements.filter(
                (r) => r.tier === 'Legend' || r.tier === 'All-Star'
              );
              const isActive = state.activeSeason === season.id;

              return (
                <div
                  key={season.id}
                  className={`p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    isActive ? 'bg-red-50 border-l-4 border-l-red-700' : ''
                  }`}
                >
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                      <span className="font-display text-sm font-bold text-slate-900">
                        {seasonLabel(season.id)}
                      </span>
                      {isActive && (
                        <span className="px-1.5 py-0.5 rounded bg-red-700 text-white text-[10px] font-bold uppercase tracking-wider">
                          {t('Active Season')}
                        </span>
                      )}
                      <span className="font-mono text-slate-500 tabular-nums">
                        {t('{a}/{b} trades', { a: executed, b: seasonTrades.length })}
                        {skipped > 0 ? ` (${t('{n} skipped', { n: skipped })})` : ''}
                        {seasonRetirements.length > 0
                          ? ` · ${t('{a}/{b} retired', { a: retiredCount, b: seasonRetirements.length })}`
                          : ''}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{eraNote(season.id)}</p>
                    {blockbusters.length > 0 && (
                      <div className="text-xs text-slate-500 pt-1">
                        <span className="font-medium text-slate-700">{t('Marquee deals:')}</span>{' '}
                        {blockbusters.map((b) => tradeTitle(b.title)).join(' · ')}
                      </div>
                    )}
                    {keyRetirements.length > 0 && (
                      <div className="text-xs text-slate-500 pt-0.5">
                        <span className="font-medium text-slate-700">{t('Key retirements:')}</span>{' '}
                        {keyRetirements.map((r) => PLAYER_MAP[r.playerId]?.name ?? r.playerId).join(' · ')}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpToSeasonQueue(season.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-11 sm:min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 self-start md:self-center cursor-pointer"
                  >
                    <span>{t('Open {season} Trades', { season: seasonShort(season.id) })}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
