import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  RotateCcw,
  SkipForward,
  SlidersHorizontal,
} from 'lucide-react';
import { useState } from 'react';
import { PLAYER_MAP } from '../data/rosters1992';
import { TEAM_MAP } from '../data/teams1992';
import { HistoricalTrade, TradeDecisionStatus } from '../types/nba';
import { TeamCrest } from './TeamCrest';

interface TradeCardProps {
  trade: HistoricalTrade;
  status: TradeDecisionStatus;
  onSetDecision: (tradeId: string, status: TradeDecisionStatus) => void;
  onCustomizeTrade: (trade: HistoricalTrade) => void;
}

export function TradeCard({
  trade,
  status,
  onSetDecision,
  onCustomizeTrade,
}: TradeCardProps) {
  const [guideExpanded, setGuideExpanded] = useState(false);

  const statusConfig = {
    pending: {
      label: 'Pending Decision',
      colorClass: 'text-amber-700',
      Icon: Clock,
    },
    executed: {
      label: 'Executed in MyNBA',
      colorClass: 'text-emerald-700',
      Icon: CheckCircle2,
    },
    skipped: {
      label: 'Skipped (Alt Timeline)',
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
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-mono tabular-nums font-medium text-slate-700">
              {trade.displayDate}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{trade.season}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                trade.significance === 'Blockbuster'
                  ? 'font-semibold text-red-700'
                  : 'font-medium text-slate-600'
              }
            >
              {trade.significance}
            </span>
            {trade.preTipoff1992 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-slate-500">Pre-Opening Night 1992</span>
              </>
            )}
          </div>

          <div className={`inline-flex items-center gap-1.5 text-xs font-medium ${statusConfig.colorClass}`}>
            <StatusIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{statusConfig.label}</span>
          </div>
        </div>

        {/* Title & Historical Impact */}
        <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug">
          {trade.title}
        </h3>
        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed max-w-3xl">
          {trade.historicalImpact}
        </p>

        {/* Trade Legs Matrix (separated by hairline border, never nested cards) */}
        <div
          className={`mt-5 pt-4 border-t border-slate-100 grid gap-6 ${
            trade.legs.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
          }`}
        >
          {trade.legs.map((leg) => {
            const team = TEAM_MAP[leg.receivingTeamId];
            return (
              <div key={leg.receivingTeamId} className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <TeamCrest teamId={leg.receivingTeamId} size="sm" />
                  <div className="text-sm font-semibold text-slate-900">
                    {team ? `${team.city} ${team.name}` : leg.receivingTeamId}{' '}
                    <span className="font-normal text-slate-500">receive</span>
                  </div>
                </div>

                <ul className="space-y-1.5 pl-9">
                  {leg.playersIn.map((playerId) => {
                    const player = PLAYER_MAP[playerId];
                    if (!player) {
                      return (
                        <li key={playerId} className="text-sm text-slate-700">
                          {playerId}
                        </li>
                      );
                    }
                    return (
                      <li
                        key={playerId}
                        className="flex items-baseline justify-between gap-2 text-sm"
                      >
                        <span className="font-medium text-slate-900">
                          {player.name}
                        </span>
                        <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                          {player.pos} · #{player.jersey}
                        </span>
                      </li>
                    );
                  })}

                  {leg.picksIn.map((pick, idx) => (
                    <li
                      key={`${leg.receivingTeamId}-pick-${idx}`}
                      className="text-xs text-slate-500"
                    >
                      + {pick}
                    </li>
                  ))}

                  {leg.playersIn.length === 0 && leg.picksIn.length === 0 && (
                    <li className="text-xs text-slate-400">Cash / Cap Relief</li>
                  )}
                </ul>
              </div>
            );
          })}
        </div>

        {/* NBA 2K Execution Guide Expandable */}
        {guideExpanded && (
          <div className="mt-5 pt-4 border-t border-slate-100 text-sm text-slate-700 space-y-2">
            <div className="font-display text-xs font-semibold text-slate-900 tracking-wide">
              NBA 2K MyNBA Manual Steps
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {trade.nba2kExecutionNote}
            </p>
            <ol className="list-decimal list-inside text-xs text-slate-600 space-y-1 pt-1">
              <li>
                In MyNBA, open <span className="font-medium text-slate-800">MyNBA Settings &gt; Trade</span> and ensure <span className="font-medium text-slate-800">Trade Override</span> is On (or control all involved teams).
              </li>
              <li>
                Navigate to <span className="font-medium text-slate-800">Front Office &gt; Propose Trade</span> and select {trade.teamsInvolved.join(' / ')}.
              </li>
              <li>
                Verify 15-man roster minimums before finalizing, then click <span className="font-medium text-slate-800">Mark Executed</span> here to update your live roster ledger.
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
            <button
              type="button"
              onClick={() => onCustomizeTrade(trade)}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-11 sm:min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Edit & Apply</span>
            </button>

            {status !== 'skipped' ? (
              <button
                type="button"
                onClick={() => onSetDecision(trade.id, 'skipped')}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-11 sm:min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" />
                <span>Skip</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSetDecision(trade.id, 'pending')}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-11 sm:min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Pending</span>
              </button>
            )}

            {status !== 'executed' ? (
              <button
                type="button"
                onClick={() => onSetDecision(trade.id, 'executed')}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-11 sm:min-h-9 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Mark Executed</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSetDecision(trade.id, 'pending')}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-11 sm:min-h-9 rounded-md border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-xs font-medium text-emerald-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Undo Executed</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
