import { ArrowRight } from 'lucide-react';
import { HISTORICAL_TRADES } from '../data/historicalTrades';
import { SEASONS } from '../data/teams1992';
import { LeagueLedgerState, SeasonId } from '../types/nba';
import { PWAInstallButton } from './PWAInstallButton';

interface TimelineViewProps {
  state: LeagueLedgerState;
  onJumpToSeasonQueue: (season: SeasonId) => void;
}

export function TimelineView({ state, onJumpToSeasonQueue }: TimelineViewProps) {
  return (
    <div className="space-y-8">
      <div className="pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-slate-500 mb-1">
            NBA 2K27 MyNBA Jordan Era Blueprint
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Era Setup &amp; Season Roadmap (1991–2002)
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
            How to keep your 2K27 Jordan Era starting rosters (1991–92) untouched while controlling all league trades manually for authentic NBA history.
          </p>
        </div>
        <div className="shrink-0">
          <PWAInstallButton variant="compact" />
        </div>
      </div>

      {/* 3-Step MyNBA Setup Guide */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <h2 className="font-display text-base font-semibold text-slate-900 mb-4">
          Recommended MyNBA Settings (Zero Pre-Edit Roster Method)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-slate-100">
          <div>
            <div className="font-mono text-xs font-semibold text-red-700 mb-1">
              01. Load Custom 1991–92 Roster
            </div>
            <h3 className="text-sm font-semibold text-slate-900">
              Start Clean With All Stars Included
            </h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              Load your custom 1991–92 roster (with Charles Barkley on Philadelphia, Reggie Miller on Indiana, Bird on Boston, and Magic on Los Angeles) and leave it unedited. Select all 27 teams so you act as league commissioner.
            </p>
          </div>

          <div>
            <div className="font-mono text-xs font-semibold text-red-700 mb-1">
              02. Prevent CPU Chaos
            </div>
            <h3 className="text-sm font-semibold text-slate-900">
              Enable Trade Override & Trade Approval
            </h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              In <span className="font-medium text-slate-800">MyNBA Settings &gt; Trade</span>, turn <span className="font-medium text-slate-800">Trade Override ON</span> and <span className="font-medium text-slate-800">Trade Approval ON</span> (or turn CPU Trades OFF). This stops AI teams from making random ahistorical swaps while letting you force exact real-life trades.
            </p>
          </div>

          <div>
            <div className="font-mono text-xs font-semibold text-red-700 mb-1">
              03. Decide & Execute Manually
            </div>
            <h3 className="text-sm font-semibold text-slate-900">
              Follow Each Season’s Ledger
            </h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              As you sim to each date or trade deadline, check the Trade Queue here. Choose <span className="font-medium text-slate-800">Mark Executed</span> for historical accuracy, <span className="font-medium text-slate-800">Skip</span> for alternate timelines, or <span className="font-medium text-slate-800">Edit & Apply</span> if draft classes shifted.
            </p>
          </div>
        </div>
      </section>

      {/* Custom Rosters & Draft Class Workflow */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Custom Rosters & Draft Class Workflow (Huffs Hoops & 2K Share)
          </h2>
          <span className="text-xs text-slate-500">
            1991–92 Base Roster · 1992–2001 Annual Drafts
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-3 border-t border-slate-100">
          <div>
            <div className="font-mono text-xs font-semibold text-red-700 mb-1">
              01. Base Roster vs. Annual Drafts
            </div>
            <h3 className="text-sm font-semibold text-slate-900">
              Load 1991–92 Once, Draft Classes Yearly
            </h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              In MyNBA, load your <span className="font-medium text-slate-800">1991–92 custom roster</span> only at save creation (<span className="font-medium text-slate-800">User-Created Rosters</span>). Each following season, load <span className="font-medium text-slate-800">Huffs Hoops</span> 1992, 1993, 1994+ files via <span className="font-medium text-slate-800">Scouting &gt; Load Draft Class</span> so real rookies replace generic filler players.
            </p>
          </div>

          <div>
            <div className="font-mono text-xs font-semibold text-red-700 mb-1">
              02. Draft-Night Trades
            </div>
            <h3 className="text-sm font-semibold text-slate-900">
              Handle Lottery Shifts With Edit & Apply
            </h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              On draft night, execute marquee rookie swaps (Webber/Penny, Kobe/Divac, Dirk, Vince) using <span className="font-medium text-slate-800">Trade Override ON</span>. If MyNBA lottery odds send a prospect to a different franchise, use <span className="font-medium text-slate-800">Edit & Apply</span> on that trade card to match your save.
            </p>
          </div>

          <div>
            <div className="font-mono text-xs font-semibold text-red-700 mb-1">
              03. Deep Bench & Stashes
            </div>
            <h3 className="text-sm font-semibold text-slate-900">
              Sync Extra Custom Prospects
            </h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              Because Huffs Hoops includes second-rounders, international stashes, and undrafted prospects, open any team’s <span className="font-medium text-slate-800">Team Detail</span> roster view and click <span className="font-medium text-slate-800">Add Custom Player</span> whenever you need an extra player tracked in manual deals.
            </p>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600">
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
      </section>

      {/* Season-by-Season Roadmap */}
      <section className="space-y-3">
        <h2 className="font-display text-base font-semibold text-slate-900">
          Season-by-Season Trade Roadmap
        </h2>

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
            const isActive = state.activeSeason === season.id;

            return (
              <div
                key={season.id}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-2.5 text-xs">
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
                      {executed}/{seasonTrades.length} executed
                      {skipped > 0 ? ` (${skipped} skipped)` : ''}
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
                </div>

                <button
                  type="button"
                  onClick={() => onJumpToSeasonQueue(season.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 self-start md:self-center cursor-pointer"
                >
                  <span>Open {season.shortLabel} Queue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
