import { Download, RotateCcw, Trash2 } from 'lucide-react';
import { HISTORICAL_RETIREMENTS } from '../data/historicalRetirements';
import { HISTORICAL_TRADES } from '../data/historicalTrades';
import { LeagueLedgerState, TradeDecisionStatus } from '../types/nba';
import { resolvePlayer } from '../utils/rosterEngine';

interface TransactionLogViewProps {
  state: LeagueLedgerState;
  onSetDecision: (tradeId: string, status: TradeDecisionStatus) => void;
  onDeleteCustomTrade: (customTradeId: string) => void;
  onSetRetirementDecision: (retirementId: string, status: TradeDecisionStatus) => void;
  onRemoveManualRetirement: (playerId: string) => void;
  onGoToQueue: () => void;
}

export function TransactionLogView({
  state,
  onSetDecision,
  onDeleteCustomTrade,
  onSetRetirementDecision,
  onRemoveManualRetirement,
  onGoToQueue,
}: TransactionLogViewProps) {
  const historicalEntries = HISTORICAL_TRADES.filter(
    (t) => state.decisions[t.id] === 'executed' || state.decisions[t.id] === 'skipped'
  ).map((t) => ({
    kind: 'historical' as const,
    id: t.id,
    sortDate: t.date,
    displayDate: t.displayDate,
    season: t.season,
    title: t.title,
    teams: t.teamsInvolved.join(' / '),
    status: state.decisions[t.id] as 'executed' | 'skipped',
    summary: t.legs
      .map((l) => {
        const assets = [
          ...l.playersIn.map((pid) => resolvePlayer(pid, state.customPlayers)?.name ?? pid),
          ...l.picksIn,
        ];
        return `${l.receivingTeamId}: ${assets.join(', ') || 'Cap Relief'}`;
      })
      .join(' | '),
  }));

  const customEntries = state.customTrades.map((ct) => ({
    kind: 'custom' as const,
    id: ct.id,
    sortDate: ct.createdAt,
    displayDate: ct.displayDate,
    season: ct.season,
    title: ct.title,
    teams: ct.teamsInvolved.join(' / '),
    status: 'executed' as const,
    summary: ct.legs
      .map((l) => {
        const assets = [
          ...l.playersIn.map((pid) => resolvePlayer(pid, state.customPlayers)?.name ?? pid),
          ...l.picksIn,
        ];
        return `${l.receivingTeamId}: ${assets.join(', ') || 'Cap Relief'}`;
      })
      .join(' | '),
  }));

  const historicalRetirementEntries = HISTORICAL_RETIREMENTS.filter(
    (r) =>
      state.retirementDecisions?.[r.id] === 'executed' ||
      state.retirementDecisions?.[r.id] === 'skipped'
  ).map((r) => {
    const player = resolvePlayer(r.playerId, state.customPlayers);
    return {
      kind: 'historical-retirement' as const,
      id: r.id,
      sortDate: r.date,
      displayDate: r.displayDate,
      season: r.season,
      title: `${player ? player.name : r.playerId} (${r.tier} Retirement)`,
      teams: r.teamId,
      status: state.retirementDecisions![r.id] as 'executed' | 'skipped',
      summary: r.summary,
    };
  });

  const manualRetirementEntries = Object.values(state.manualRetirements ?? {}).map((m) => {
    const player = resolvePlayer(m.playerId, state.customPlayers);
    return {
      kind: 'manual-retirement' as const,
      id: m.playerId,
      sortDate:
        state.retirementTimestamps?.[`manual:${m.playerId}`] ?? `${m.season}-99`,
      displayDate: m.displayDate,
      season: m.season,
      title: `${player ? player.name : m.playerId} (Team Retirement)`,
      teams: m.retiredFromTeamId,
      status: 'executed' as const,
      summary: m.note ?? `Manually retired from ${m.retiredFromTeamId} live roster.`,
    };
  });

  const allEntries = [
    ...historicalEntries,
    ...customEntries,
    ...historicalRetirementEntries,
    ...manualRetirementEntries,
  ].sort((a, b) => a.sortDate.localeCompare(b.sortDate));

  const handleExportCsv = () => {
    const header = ['Date', 'Season', 'Type', 'Status', 'Teams', 'Title', 'Details'];
    const rows = allEntries.map((entry) => {
      const typeLabel =
        entry.kind === 'custom'
          ? 'Custom Manual Trade'
          : entry.kind === 'historical'
            ? 'Historical Trade'
            : entry.kind === 'manual-retirement'
              ? 'Manual Retirement'
              : 'Historical Retirement';
      const statusLabel =
        entry.kind === 'historical-retirement' || entry.kind === 'manual-retirement'
          ? entry.status === 'executed'
            ? 'retired'
            : 'skipped'
          : entry.status;
      return [
        entry.displayDate,
        entry.season,
        typeLabel,
        statusLabel,
        entry.teams,
        `"${entry.title.replace(/"/g, '""')}"`,
        `"${entry.summary.replace(/"/g, '""')}"`,
      ];
    });
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jordan-era-transaction-log.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="text-xs font-medium text-slate-500 mb-1">
            Commissioner Audit Trail
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Transaction Log
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
            Every trade and retirement executed or skipped in your MyNBA simulation, kept separate from your untouched 1991-92 base rosters.
          </p>
        </div>

        {allEntries.length > 0 && (
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 px-3.5 py-2 min-h-11 sm:min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CSV</span>
          </button>
        )}
      </div>

      {allEntries.length > 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold text-slate-500 tracking-wide">
                  <th className="py-2.5 pl-5 pr-3 whitespace-nowrap">Date</th>
                  <th className="py-2.5 px-3 whitespace-nowrap">Season</th>
                  <th className="py-2.5 px-3 whitespace-nowrap">Teams</th>
                  <th className="py-2.5 px-3">Transaction & Details</th>
                  <th className="py-2.5 px-3 whitespace-nowrap">Decision</th>
                  <th className="py-2.5 pl-3 pr-5 text-right whitespace-nowrap">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {allEntries.map((entry) => {
                  const isRetirement =
                    entry.kind === 'historical-retirement' ||
                    entry.kind === 'manual-retirement';

                  return (
                    <tr
                      key={`${entry.kind}-${entry.id}`}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-3 pl-5 pr-3 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap align-top">
                        {entry.displayDate}
                      </td>
                      <td className="py-3 px-3 font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap align-top">
                        {entry.season}
                      </td>
                      <td className="py-3 px-3 font-mono text-xs font-semibold text-slate-800 whitespace-nowrap align-top">
                        {entry.teams}
                      </td>
                      <td className="py-3 px-3 align-top">
                        <div className="font-medium text-slate-900">
                          {entry.title}
                          {entry.kind === 'custom' && (
                            <span className="ml-2 text-xs font-normal text-red-700">
                              · Custom
                            </span>
                          )}
                          {entry.kind === 'manual-retirement' && (
                            <span className="ml-2 text-xs font-normal text-red-700">
                              · Manual
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-500 leading-relaxed">
                          {entry.summary}
                        </div>
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap align-top text-xs font-medium">
                        {entry.status === 'executed' ? (
                          <span className="text-emerald-700">
                            {isRetirement ? 'Retired' : 'Executed'}
                          </span>
                        ) : (
                          <span className="text-slate-500">Skipped</span>
                        )}
                      </td>
                      <td className="py-3 pl-3 pr-5 text-right whitespace-nowrap align-top">
                        {entry.kind === 'historical' ? (
                          <button
                            type="button"
                            onClick={() => onSetDecision(entry.id, 'pending')}
                            className="inline-flex items-center gap-1 min-h-9 sm:min-h-7 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Undo</span>
                          </button>
                        ) : entry.kind === 'custom' ? (
                          <button
                            type="button"
                            onClick={() => onDeleteCustomTrade(entry.id)}
                            className="inline-flex items-center gap-1 min-h-9 sm:min-h-7 text-xs font-medium text-red-700 hover:text-red-800 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Remove</span>
                          </button>
                        ) : entry.kind === 'historical-retirement' ? (
                          <button
                            type="button"
                            onClick={() => onSetRetirementDecision(entry.id, 'pending')}
                            className="inline-flex items-center gap-1 min-h-9 sm:min-h-7 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Undo</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onRemoveManualRetirement(entry.id)}
                            className="inline-flex items-center gap-1 min-h-9 sm:min-h-7 text-xs font-medium text-red-700 hover:text-red-800 cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Restore</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-lg p-10 text-center">
          <h3 className="font-display text-base font-semibold text-slate-900">
            No transactions logged yet
          </h3>
          <p className="mt-1 text-sm text-slate-500 max-w-md mx-auto">
            Mark historical deals or retirements in your queues, retire a player manually from League Rosters, or create a custom trade to begin tracking your league’s history.
          </p>
          <div className="mt-5">
            <button
              type="button"
              onClick={onGoToQueue}
              className="px-4 py-2 min-h-11 sm:min-h-10 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer"
            >
              Open Trades
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

