import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  RotateCcw,
  SkipForward,
} from 'lucide-react';
import { useState } from 'react';
import { TEAM_MAP } from '../data/teams1992';
import {
  HistoricalRetirement,
  Player,
  TradeDecisionStatus,
} from '../types/nba';
import { resolvePlayer } from '../utils/rosterEngine';
import { TeamCrest } from './TeamCrest';

interface RetirementCardProps {
  retirement: HistoricalRetirement;
  status: TradeDecisionStatus;
  liveTeamId?: string;
  customPlayers?: Player[];
  onSetDecision: (retirementId: string, status: TradeDecisionStatus) => void;
}

export function RetirementCard({
  retirement,
  status,
  liveTeamId,
  customPlayers,
  onSetDecision,
}: RetirementCardProps) {
  const [guideExpanded, setGuideExpanded] = useState(false);

  const player = resolvePlayer(retirement.playerId, customPlayers);
  const historicalTeam = TEAM_MAP[retirement.teamId];
  const displayTeamId = liveTeamId ?? retirement.teamId;
  const displayTeam = TEAM_MAP[displayTeamId];

  const statusConfig = {
    pending: {
      label: 'Pending Decision',
      colorClass: 'text-amber-700',
      Icon: Clock,
    },
    executed: {
      label: 'Retired in MyNBA',
      colorClass: 'text-emerald-700',
      Icon: CheckCircle2,
    },
    skipped: {
      label: 'Skipped (Stayed Active)',
      colorClass: 'text-slate-500',
      Icon: SkipForward,
    },
  }[status];

  const StatusIcon = statusConfig.Icon;

  return (
    <article
      className={`bg-white border rounded-lg transition-colors ${
        status === 'executed'
          ? 'border-emerald-200'
          : status === 'skipped'
            ? 'border-slate-200 opacity-80'
            : 'border-slate-200'
      }`}
    >
      <div className="p-5 sm:p-6">
        {/* Top Metadata Row — Zero-Pill unboxed text with typographic separators */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-mono tabular-nums font-medium text-slate-700">
              {retirement.displayDate}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{retirement.season}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                retirement.tier === 'Legend'
                  ? 'font-semibold text-red-700'
                  : retirement.tier === 'All-Star'
                    ? 'font-medium text-slate-700'
                    : 'font-medium text-slate-600'
              }
            >
              {retirement.tier}
            </span>
          </div>

          <div
            className={`inline-flex items-center gap-1.5 text-xs font-medium ${statusConfig.colorClass}`}
          >
            <StatusIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{statusConfig.label}</span>
          </div>
        </div>

        {/* Player & Franchise Header */}
        <div className="flex items-start gap-3.5">
          <TeamCrest teamId={displayTeamId} size="md" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug">
                {player ? player.name : retirement.playerId}
              </h3>
              {player && (
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {player.pos} · #{player.jersey}
                </span>
              )}
            </div>
            <div className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span>
                Historical final team:{' '}
                <span className="font-medium text-slate-700">
                  {historicalTeam
                    ? `${historicalTeam.city} ${historicalTeam.name}`
                    : retirement.teamId}
                </span>
              </span>
              {liveTeamId && liveTeamId !== retirement.teamId && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-700 font-medium">
                    Currently on{' '}
                    {displayTeam
                      ? `${displayTeam.city} ${displayTeam.name}`
                      : liveTeamId}{' '}
                    in live league
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Historical Context */}
        <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-3xl">
          {retirement.summary}
        </p>

        {/* NBA 2K Execution Guide Expandable */}
        {guideExpanded && (
          <div className="mt-5 pt-4 border-t border-slate-100 text-sm text-slate-700 space-y-2">
            <div className="font-display text-xs font-semibold text-slate-900 tracking-wide">
              NBA 2K MyNBA Retirement Steps
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {retirement.nba2kExecutionNote}
            </p>
            <ol className="list-decimal list-inside text-xs text-slate-600 space-y-1 pt-1">
              <li>
                During the offseason or mid-season in MyNBA, check{' '}
                <span className="font-medium text-slate-800">
                  League History / Retirements
                </span>{' '}
                to see if the CPU retired{' '}
                <span className="font-medium text-slate-800">
                  {player ? player.name : retirement.playerId}
                </span>{' '}
                automatically.
              </li>
              <li>
                If still active in 2K, open{' '}
                <span className="font-medium text-slate-800">
                  Roster &gt; Edit Player &gt; Vitals
                </span>{' '}
                to raise age/retirement likelihood before the offseason, or release them to Free Agency.
              </li>
              <li>
                Click <span className="font-medium text-slate-800">Mark Retired</span>{' '}
                here to remove them from your Live Simulated roster (you can undo anytime for comebacks).
              </li>
            </ol>
          </div>
        )}

        {/* Action Row */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setGuideExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 min-h-11 sm:min-h-8 py-1.5 cursor-pointer"
          >
            {guideExpanded ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
            <span>2K Execution Guide</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {status !== 'skipped' ? (
              <button
                type="button"
                onClick={() => onSetDecision(retirement.id, 'skipped')}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-11 sm:min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" />
                <span>Skip</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSetDecision(retirement.id, 'pending')}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-11 sm:min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Pending</span>
              </button>
            )}

            {status !== 'executed' ? (
              <button
                type="button"
                onClick={() => onSetDecision(retirement.id, 'executed')}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-11 sm:min-h-9 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Mark Retired</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSetDecision(retirement.id, 'pending')}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-11 sm:min-h-9 rounded-md border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-xs font-medium text-emerald-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Undo Retired</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
