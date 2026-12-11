import { ArrowRight, Layers, Sliders, UserMinus, Wrench } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SEASON_SLIDER_PROFILES } from '../data/gameplaySliders';
import { HISTORICAL_RETIREMENTS } from '../data/historicalRetirements';
import { HISTORICAL_TRADES } from '../data/historicalTrades';
import { PLAYER_MAP } from '../data/rosters1992';
import { SEASONS } from '../data/teams1992';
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

export function TimelineView({ state, onJumpToSeasonQueue }: TimelineViewProps) {
  const [activeSection, setActiveSection] = useState<EraSetupSection>('all');

  const defaultSliderSeason: SeasonId =
    state.activeSeason === '1992-offseason' ? '1992-93' : state.activeSeason;
  const [selectedSliderSeason, setSelectedSliderSeason] =
    useState<SeasonId>(defaultSliderSeason);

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

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="pb-5 border-b border-slate-200 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-slate-500 mb-1">
              NBA 2K27 MyNBA Jordan Era Blueprint
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Era Setup &amp; Simulation Guide (1991–2002)
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
              Organized step-by-step from pre-save roster settings and annual draft classes to gameplay sliders, player retirements, and your decade roadmap.
            </p>
          </div>
          <div className="shrink-0">
            <PWAInstallButton variant="compact" />
          </div>
        </div>

        {/* Section Filter Bar */}
        <div
          className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-md"
          role="tablist"
          aria-label="Filter Era Setup sections"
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
                  isSelected
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 01: LEAGUE SETUP & ANNUAL DRAFTS */}
      {showSection('league') && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-red-700 shrink-0" />
              <h2 className="font-display text-base font-semibold text-slate-900">
                <span className="font-mono text-red-700 mr-2">01</span>
                League Settings &amp; Annual Draft Classes
              </h2>
            </div>
            <span className="text-xs text-slate-500 hidden sm:inline">
              Pre-Tipoff &amp; Offseason Prep
            </span>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
            {/* Part A: Recommended MyNBA Settings */}
            <div className="p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  A. MyNBA Settings (Zero Pre-Edit Roster Method)
                </h3>
                <span className="text-xs text-slate-500">Set once at save creation</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-3 border-t border-slate-100">
                <div>
                  <div className="font-mono text-xs font-semibold text-red-700 mb-1">
                    Step 1 · Load 1991–92 Roster
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    Start Clean With All Stars Included
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    Load your custom 1991–92 roster (with Charles Barkley on Philadelphia, Reggie Miller on Indiana, Bird on Boston, and Magic on Los Angeles) and leave it unedited. Select all 27 teams so you act as league commissioner.
                  </p>
                </div>

                <div>
                  <div className="font-mono text-xs font-semibold text-red-700 mb-1">
                    Step 2 · Prevent CPU Chaos
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    Enable Trade Override &amp; Approval
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    In <span className="font-medium text-slate-800">MyNBA Settings &gt; Trade</span>, turn <span className="font-medium text-slate-800">Trade Override ON</span> and <span className="font-medium text-slate-800">Trade Approval ON</span> (or turn CPU Trades OFF). This stops AI teams from making random swaps while letting you force exact real-life trades.
                  </p>
                </div>

                <div>
                  <div className="font-mono text-xs font-semibold text-red-700 mb-1">
                    Step 3 · Execute Season Ledger
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    Follow Trades &amp; Deadlines
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    As you sim to each date or trade deadline, check the <span className="font-medium text-slate-800">Trades</span> tab. Choose <span className="font-medium text-slate-800">Mark Executed</span> for historical accuracy, <span className="font-medium text-slate-800">Skip</span> for alternate timelines, or <span className="font-medium text-slate-800">Edit &amp; Apply</span> if draft classes shifted.
                  </p>
                </div>
              </div>

              {/* Trade & League Control Configuration Table */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h4 className="font-display text-xs font-semibold text-slate-900 tracking-wide">
                    Trade &amp; Commissioner Control Settings (Prevent CPU-CPU Trades)
                  </h4>
                  <span className="font-mono text-[11px] text-slate-500">
                    MyNBA Settings &gt; Trade / League
                  </span>
                </div>

                <div className="overflow-x-auto -mx-6 px-6">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500 tracking-wide">
                        <th className="py-2 pr-3 whitespace-nowrap">Menu</th>
                        <th className="py-2 px-3 whitespace-nowrap">MyNBA Setting</th>
                        <th className="py-2 px-3 whitespace-nowrap">Recommended Value</th>
                        <th className="py-2 pl-3">Why It Keeps Total Control</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      <tr className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-3 text-slate-500 whitespace-nowrap align-top">Trade</td>
                        <td className="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap align-top">CPU Trades</td>
                        <td className="py-2.5 px-3 font-mono font-semibold text-red-700 whitespace-nowrap align-top">OFF</td>
                        <td className="py-2.5 pl-3 text-slate-600 leading-relaxed align-top">
                          Completely blocks AI-to-AI trades so teams never swap away stars, role players, or draft picks without you.
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-3 text-slate-500 whitespace-nowrap align-top">Trade</td>
                        <td className="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap align-top">Trade Override</td>
                        <td className="py-2.5 px-3 font-mono font-semibold text-emerald-700 whitespace-nowrap align-top">ON</td>
                        <td className="py-2.5 pl-3 text-slate-600 leading-relaxed align-top">
                          Forces every historical 2-team or 3-team deal through regardless of AI trade logic or team interest.
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-3 text-slate-500 whitespace-nowrap align-top">Trade</td>
                        <td className="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap align-top">Trade Approval</td>
                        <td className="py-2.5 px-3 font-mono font-semibold text-emerald-700 whitespace-nowrap align-top">ON</td>
                        <td className="py-2.5 pl-3 text-slate-600 leading-relaxed align-top">
                          Commissioner safety gate—even if CPU Trades are toggled on later, every proposed trade requires your approval.
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-3 text-slate-500 whitespace-nowrap align-top">Trade</td>
                        <td className="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap align-top">Financial Trade Rules</td>
                        <td className="py-2.5 px-3 font-mono font-semibold text-slate-900 whitespace-nowrap align-top">OFF</td>
                        <td className="py-2.5 pl-3 text-slate-600 leading-relaxed align-top">
                          Prevents salary-matching percentages and base-year exceptions from blocking real 1990s contracts and lopsided deals.
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-3 text-slate-500 whitespace-nowrap align-top">Trade</td>
                        <td className="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap align-top">Recently Signed / Drafted Locks</td>
                        <td className="py-2.5 px-3 font-mono font-semibold text-slate-900 whitespace-nowrap align-top">OFF</td>
                        <td className="py-2.5 pl-3 text-slate-600 leading-relaxed align-top">
                          Disables 30-day/60-day &amp; Dec 15 waits so draft-night swaps (Webber/Penny, Kobe/Divac) execute immediately.
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-3 text-slate-500 whitespace-nowrap align-top">Trade</td>
                        <td className="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap align-top">Stepien Rule</td>
                        <td className="py-2.5 px-3 font-mono font-semibold text-slate-900 whitespace-nowrap align-top">OFF</td>
                        <td className="py-2.5 pl-3 text-slate-600 leading-relaxed align-top">
                          Prevents future consecutive first-round pick restrictions from rejecting multi-pick historical trades.
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-3 text-slate-500 whitespace-nowrap align-top">Trade</td>
                        <td className="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap align-top">Trade Deadline</td>
                        <td className="py-2.5 px-3 font-mono font-semibold text-slate-900 whitespace-nowrap align-top">ON (Historical)</td>
                        <td className="py-2.5 pl-3 text-slate-600 leading-relaxed align-top">
                          Keeps February deadlines authentic; temporarily set OFF only if you need to process a missed deal after the deadline.
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-3 text-slate-500 whitespace-nowrap align-top">Team</td>
                        <td className="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap align-top">User Team Control</td>
                        <td className="py-2.5 px-3 font-mono font-semibold text-slate-900 whitespace-nowrap align-top">All 27–29 Teams</td>
                        <td className="py-2.5 pl-3 text-slate-600 leading-relaxed align-top">
                          Full commissioner control for trades, releases, and retirements; keep CPU Auto-Manage ON for Lineups/Scouting if desired.
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-3 text-slate-500 whitespace-nowrap align-top">Rules</td>
                        <td className="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap align-top">Rule Changes &amp; Expansion</td>
                        <td className="py-2.5 px-3 font-mono font-semibold text-slate-900 whitespace-nowrap align-top">Manual / Approve</td>
                        <td className="py-2.5 pl-3 text-slate-600 leading-relaxed align-top">
                          Control 1995 expansion (TOR/VAN) and rule changes (1994–97 22 ft arc, 2001–02 zone defense) manually instead of random CPU votes.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Part B: Custom Rosters & Draft Class Workflow */}
            <div className="p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  B. Custom Rosters &amp; Draft Class Workflow (Huffs Hoops &amp; 2K Share)
                </h3>
                <span className="text-xs text-slate-500">
                  1991–92 Base · 1992–2001 Drafts
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-3 border-t border-slate-100">
                <div>
                  <div className="font-mono text-xs font-semibold text-red-700 mb-1">
                    Step 1 · Base vs. Drafts
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    Load 1991–92 Once, Drafts Yearly
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    Load your <span className="font-medium text-slate-800">1991–92 custom roster</span> only at save creation (<span className="font-medium text-slate-800">User-Created Rosters</span>). Each following season, load <span className="font-medium text-slate-800">Huffs Hoops</span> 1992, 1993, 1994+ files via <span className="font-medium text-slate-800">Scouting &gt; Load Draft Class</span> so real rookies replace generic filler players.
                  </p>
                </div>

                <div>
                  <div className="font-mono text-xs font-semibold text-red-700 mb-1">
                    Step 2 · Draft-Night Swaps
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    Handle Lottery Shifts With Edit &amp; Apply
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    On draft night, execute marquee rookie swaps (Webber/Penny, Kobe/Divac, Dirk, Vince) using <span className="font-medium text-slate-800">Trade Override ON</span>. If MyNBA lottery odds send a prospect to a different franchise, use <span className="font-medium text-slate-800">Edit &amp; Apply</span> on that trade card to match your save.
                  </p>
                </div>

                <div>
                  <div className="font-mono text-xs font-semibold text-red-700 mb-1">
                    Step 3 · Deep Bench &amp; Stashes
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    Sync Extra Custom Prospects
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    Because Huffs Hoops includes second-rounders, international stashes, and undrafted prospects, open any team’s <span className="font-medium text-slate-800">Team Detail</span> roster view and click <span className="font-medium text-slate-800">Add Custom Player</span> whenever you need an extra player tracked in manual deals.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600">
                <div>
                  <span className="font-semibold text-slate-800">Recommended 1991–92 Starting Rosters:</span>{' '}
                  <span>
                    MJWizards / <span className="font-mono">jd@os</span> (full CAPs for Barkley &amp; Reggie Miller) · Attention to Detail (ATD simulation sliders &amp; tendencies) · NLSC Forums / Stildo33 (PC cyberface packs) · Player DNA individual imports.
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-slate-800">Recommended 1992–2001 Draft Classes:</span>{' '}
                  <span>
                    Huffs Hoops (1992, 1993, 1994+ deep historical classes with filler removed) · TrillyDaGoat / <span className="font-mono">TrillysRosters</span> (70+ real prospects per draft year).
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 02: GAMEPLAY & SIM SLIDERS BY YEAR */}
      {showSection('sliders') && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-red-700 shrink-0" />
              <h2 className="font-display text-base font-semibold text-slate-900">
                <span className="font-mono text-red-700 mr-2">02</span>
                Gameplay &amp; Sim Sliders by Year (1991–2002)
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-500 tabular-nums hidden sm:inline">
              0–100 Scale · 12-Min Quarters
            </span>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
            <p className="text-xs text-slate-600 max-w-3xl leading-relaxed">
              Tune these NBA 2K27 gameplay and simulation sliders at the start of each season so 3-point attempts, game speed/rhythm, pace, foul calls, and defense reflect real NBA history.
            </p>

            {/* Season Selector */}
            <div
              className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-md"
              role="tablist"
              aria-label="Select season slider preset"
            >
              {SEASON_SLIDER_PROFILES.map((profile) => {
                const isSelected = profile.seasonId === activeSliderProfile.seasonId;
                const isCurrentSimSeason =
                  profile.seasonId ===
                  (state.activeSeason === '1992-offseason'
                    ? '1992-93'
                    : state.activeSeason);
                return (
                  <button
                    key={profile.seasonId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedSliderSeason(profile.seasonId)}
                    className={`px-2.5 py-1.5 min-h-9 sm:min-h-8 rounded text-xs font-mono tabular-nums transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-white text-slate-900 font-semibold shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {profile.shortLabel}
                    {isCurrentSimSeason ? ' · Active' : ''}
                  </button>
                );
              })}
            </div>

            {/* Real NBA Benchmarks Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 py-3.5 border-y border-slate-100">
              <div>
                <div className="text-[11px] font-medium text-slate-500">NBA Avg PPG</div>
                <div className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  {activeSliderProfile.nbaBenchmarks.ppg}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-slate-500">League Pace</div>
                <div className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  {activeSliderProfile.nbaBenchmarks.pace}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-slate-500">2K Game Speed</div>
                <div className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  {activeSliderProfile.nbaBenchmarks.gameSpeed}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-slate-500">3PA / Game</div>
                <div className="font-mono text-lg font-semibold text-red-700 tabular-nums">
                  {activeSliderProfile.nbaBenchmarks.threePa}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-slate-500">League 3P%</div>
                <div className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  {activeSliderProfile.nbaBenchmarks.threePct}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-slate-500">FTA / Game</div>
                <div className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  {activeSliderProfile.nbaBenchmarks.fta}
                </div>
              </div>
            </div>

            {/* Era Rule / Style Note */}
            <p className="text-xs text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-900">
                {activeSliderProfile.label} Focus:
              </span>{' '}
              {activeSliderProfile.eraRuleNote}
            </p>

            {/* Slider Breakdown Table */}
            <div className="overflow-x-auto -mx-6 px-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500 tracking-wide">
                    <th className="py-2 pr-3 whitespace-nowrap">Area</th>
                    <th className="py-2 px-3 whitespace-nowrap">2K27 Slider</th>
                    <th className="py-2 px-3 whitespace-nowrap">Recommended</th>
                    <th className="py-2 pl-3">Why / Simulation Impact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {activeSliderProfile.sliders.map((row) => (
                    <tr key={row.sliderName} className="hover:bg-slate-50/70">
                      <td className="py-2.5 pr-3 text-slate-500 whitespace-nowrap align-top">
                        {row.category}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap align-top">
                        {row.sliderName}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap align-top">
                        <span className="font-mono font-semibold text-slate-900 tabular-nums">
                          {row.value}
                        </span>
                        {row.deltaNote && (
                          <span className="ml-2 font-mono text-[11px] font-medium text-red-700">
                            {row.deltaNote}
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 pl-3 text-slate-600 leading-relaxed align-top">
                        {row.effect}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Universal MyNBA Sim Footer */}
            <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-600">
              <div>
                <span className="font-semibold text-slate-800">Quarter Length &amp; Normalization:</span>{' '}
                Use <span className="font-medium text-slate-800">12-Min Sim &amp; Played Quarters</span> (Normalization OFF), or enable <span className="font-medium text-slate-800">Normalize Played to Sim Minutes</span> if you play shorter 6–8 min games.
              </div>
              <div>
                <span className="font-semibold text-slate-800">Key Era Turning Points:</span>{' '}
                Raise 3PT Attempts sharply for <span className="font-mono font-medium text-slate-800">1994–97</span> (22 ft arc), drop back in <span className="font-mono font-medium text-slate-800">1997–98</span>, slow speed in <span className="font-mono font-medium text-slate-800">1998–99</span>, and boost Help/Zone in <span className="font-mono font-medium text-slate-800">2001–02</span>.
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 03: PLAYER RETIREMENTS WORKFLOW */}
      {showSection('retirements') && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <UserMinus className="w-4 h-4 text-red-700 shrink-0" />
              <h2 className="font-display text-base font-semibold text-slate-900">
                <span className="font-mono text-red-700 mr-2">03</span>
                Player Retirements Workflow (Historical &amp; Manual)
              </h2>
            </div>
            <span className="text-xs text-slate-500 hidden sm:inline">
              Reversible Anytime
            </span>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="font-mono text-xs font-semibold text-red-700 mb-1">
                  Step 1 · Historical Queue
                </div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Follow Real-Life Departures
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  Open the <span className="font-medium text-slate-800">Retirements</span> tab each season to see who retired in real life (Bird, Magic, Jordan, Isiah, Drexler, Barkley, Ewing). After checking MyNBA’s offseason <span className="font-medium text-slate-800">League History / Retirements</span>, click <span className="font-medium text-slate-800">Mark Retired</span>—or <span className="font-medium text-slate-800">Skip</span> to keep them active.
                </p>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold text-red-700 mb-1">
                  Step 2 · Sync 2K27 Offseasons
                </div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Force or Delay CPU Retirements
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  If a star refuses to retire in MyNBA, edit their <span className="font-medium text-slate-800">Roster &gt; Edit Player &gt; Vitals</span> age before the offseason so CPU retires them, or release them to Free Agency with a 0-minute rotation. For temporary exits (Jordan 1993, Magic 1991), stash them in Free Agency instead of retiring permanently.
                </p>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold text-red-700 mb-1">
                  Step 3 · Manual Retire &amp; Comebacks
                </div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Retire or Restore Any Player
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  In <span className="font-medium text-slate-800">League Rosters &gt; Live Simulated &gt; Team Detail</span>, click <span className="font-medium text-slate-800">Retire</span> next to any player (including custom additions) to retire them immediately. Click <span className="font-medium text-slate-800">Restore</span> in the team’s <span className="font-medium text-slate-800">Retired From</span> list—or <span className="font-medium text-slate-800">Undo</span> in the Log—for comebacks.
                </p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600">
              <div>
                <span className="font-semibold text-slate-800">Locked Starting Baseline:</span>{' '}
                <span>
                  Retiring players only updates your <span className="font-medium text-slate-800">Live Simulated</span> rosters; your <span className="font-medium text-slate-800">2K27 Start (1991–92)</span> baseline remains untouched.
                </span>
              </div>
              <div>
                <span className="font-semibold text-slate-800">Multi-Retirement Stars:</span>{' '}
                <span>
                  Jordan (1993 &amp; 1999) and Magic (1991 &amp; 1996) are listed at each historical exit so you can simulate their absences and restore them for their comebacks.
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 04: SEASON-BY-SEASON ROADMAP */}
      {showSection('roadmap') && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-red-700 shrink-0" />
              <h2 className="font-display text-base font-semibold text-slate-900">
                <span className="font-mono text-red-700 mr-2">04</span>
                Season-by-Season Trade &amp; Retirement Roadmap
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-500 tabular-nums hidden sm:inline">
              1991–2002
            </span>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-100">
            {SEASONS.map((season) => {
              const seasonTrades = HISTORICAL_TRADES.filter(
                (t) => t.season === season.id
              );
              const executed = seasonTrades.filter(
                (t) => state.decisions[t.id] === 'executed'
              ).length;
              const skipped = seasonTrades.filter(
                (t) => state.decisions[t.id] === 'skipped'
              ).length;
              const blockbusters = seasonTrades.filter(
                (t) => t.significance === 'Blockbuster'
              );
              const seasonRetirements = HISTORICAL_RETIREMENTS.filter(
                (r) => r.season === season.id
              );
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
                  className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="font-display text-sm font-bold text-slate-900">
                        {season.label}
                      </span>
                      {isActive && (
                        <span className="text-red-700 font-medium">
                          · Active Season
                        </span>
                      )}
                      <span className="text-slate-400" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono text-slate-500 tabular-nums">
                        {executed}/{seasonTrades.length} trades
                        {skipped > 0 ? ` (${skipped} skipped)` : ''}
                        {seasonRetirements.length > 0
                          ? ` · ${retiredCount}/${seasonRetirements.length} retired`
                          : ''}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {season.eraNote}
                    </p>
                    {blockbusters.length > 0 && (
                      <div className="text-xs text-slate-500 pt-1">
                        <span className="font-medium text-slate-700">Marquee deals:</span>{' '}
                        {blockbusters.map((b) => b.title).join(' · ')}
                      </div>
                    )}
                    {keyRetirements.length > 0 && (
                      <div className="text-xs text-slate-500 pt-0.5">
                        <span className="font-medium text-slate-700">Key retirements:</span>{' '}
                        {keyRetirements
                          .map((r) => PLAYER_MAP[r.playerId]?.name ?? r.playerId)
                          .join(' · ')}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpToSeasonQueue(season.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-11 sm:min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 self-start md:self-center cursor-pointer"
                  >
                    <span>Open {season.shortLabel} Trades</span>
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
