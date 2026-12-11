import { useEffect, useState } from 'react';
import {
  buildSeedFromHistoricalTrade,
  CustomTradeModal,
  CustomTradeSeed,
} from './components/CustomTradeModal';
import { LeagueRostersView } from './components/LeagueRostersView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { RetirementQueueView } from './components/RetirementQueueView';
import { SeasonSwitcher } from './components/SeasonSwitcher';
import { Sidebar } from './components/Sidebar';
import { TimelineView } from './components/TimelineView';
import { ActiveTab, TopBar } from './components/TopBar';
import { TradeQueueView } from './components/TradeQueueView';
import { TransactionLogView } from './components/TransactionLogView';
import { HISTORICAL_RETIREMENTS } from './data/historicalRetirements';
import { usePWAInstall } from './hooks/usePWAInstall';
import { usePrefs } from './i18n/PreferencesContext';
import {
  CustomTrade,
  HistoricalTrade,
  LeagueLedgerState,
  Player,
  RetiredPlayerEntry,
  TradeDecisionStatus,
} from './types/nba';
import { resolvePlayer } from './utils/rosterEngine';

const STORAGE_KEY = 'jordan-era-trade-ledger-v3';
const LEGACY_V2_STORAGE_KEY = 'jordan-era-trade-ledger-v2';
const LEGACY_STORAGE_KEY = 'jordan-era-trade-ledger-v1';

const DEFAULT_STATE: LeagueLedgerState = {
  activeSeason: '1991-92',
  decisions: {},
  decisionTimestamps: {},
  retirementDecisions: {},
  retirementTimestamps: {},
  manualRetirements: {},
  customTrades: [],
  customPlayers: [],
  usingCustomBaseRoster: true,
  includePreTipoffTrades: false,
};

function loadInitialState(): LeagueLedgerState {
  try {
    const v3Raw = localStorage.getItem(STORAGE_KEY);
    if (v3Raw) {
      const parsed = JSON.parse(v3Raw) as Partial<LeagueLedgerState>;
      return {
        activeSeason: parsed.activeSeason ?? '1991-92',
        decisions: parsed.decisions ?? {},
        decisionTimestamps: parsed.decisionTimestamps ?? {},
        retirementDecisions: parsed.retirementDecisions ?? {},
        retirementTimestamps: parsed.retirementTimestamps ?? {},
        manualRetirements: parsed.manualRetirements ?? {},
        customTrades: Array.isArray(parsed.customTrades) ? parsed.customTrades : [],
        customPlayers: Array.isArray(parsed.customPlayers) ? parsed.customPlayers : [],
        usingCustomBaseRoster: parsed.usingCustomBaseRoster ?? true,
        includePreTipoffTrades: Boolean(parsed.includePreTipoffTrades),
      };
    }

    const legacyRaw =
      localStorage.getItem(LEGACY_V2_STORAGE_KEY) ??
      localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!legacyRaw) return DEFAULT_STATE;

    const parsed = JSON.parse(legacyRaw) as Partial<LeagueLedgerState>;
    const decisions = parsed.decisions ?? {};
    const hasDecisions = Object.keys(decisions).length > 0;
    const migratedActiveSeason =
      !hasDecisions || parsed.activeSeason === '1992-93'
        ? '1991-92'
        : (parsed.activeSeason ?? '1991-92');

    return {
      activeSeason: migratedActiveSeason,
      decisions,
      decisionTimestamps: parsed.decisionTimestamps ?? {},
      retirementDecisions: parsed.retirementDecisions ?? {},
      retirementTimestamps: parsed.retirementTimestamps ?? {},
      manualRetirements: parsed.manualRetirements ?? {},
      customTrades: Array.isArray(parsed.customTrades) ? parsed.customTrades : [],
      customPlayers: Array.isArray(parsed.customPlayers) ? parsed.customPlayers : [],
      usingCustomBaseRoster: parsed.usingCustomBaseRoster ?? true,
      includePreTipoffTrades: Boolean(parsed.includePreTipoffTrades),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<LeagueLedgerState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<ActiveTab>('queue');
  const [selectedTeamFilter, setSelectedTeamFilter] = useState<string>('ALL');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [customTradeSeed, setCustomTradeSeed] = useState<CustomTradeSeed | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [installBannerDismissed, setInstallBannerDismissed] = useState(false);
  const { isInstallable, isInstalled, isIOS } = usePWAInstall();
  const { t, formatDate } = usePrefs();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [activeTab]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleSetDecision = (tradeId: string, status: TradeDecisionStatus) => {
    setState((prev) => {
      const nextDecisions = { ...prev.decisions };
      const nextTimestamps = { ...prev.decisionTimestamps };
      if (status === 'pending') {
        delete nextDecisions[tradeId];
        delete nextTimestamps[tradeId];
      } else {
        nextDecisions[tradeId] = status;
        nextTimestamps[tradeId] = new Date().toISOString();
      }
      return {
        ...prev,
        decisions: nextDecisions,
        decisionTimestamps: nextTimestamps,
      };
    });
  };

  const handleOpenBlankCustomTrade = () => {
    setCustomTradeSeed({
      teamAId: selectedTeamFilter !== 'ALL' ? selectedTeamFilter : 'CHI',
      season: state.activeSeason,
    });
    setCustomModalOpen(true);
  };

  const handleCustomizeHistoricalTrade = (trade: HistoricalTrade) => {
    setCustomTradeSeed(buildSeedFromHistoricalTrade(trade));
    setCustomModalOpen(true);
  };

  const handleInitiateTradeForPlayer = (teamId: string, playerId: string) => {
    setCustomTradeSeed({
      teamAId: teamId,
      teamBId: teamId === 'CHI' ? 'NYK' : 'CHI',
      teamAOutgoingPlayerIds: [playerId],
      season: state.activeSeason,
    });
    setCustomModalOpen(true);
  };

  const handleSubmitCustomTrade = (
    trade: CustomTrade,
    basedOnHistoricalId?: string
  ) => {
    setState((prev) => {
      const nextDecisions = { ...prev.decisions };
      const nextTimestamps = { ...prev.decisionTimestamps };
      if (basedOnHistoricalId) {
        // Mark the original historical entry as skipped so it doesn't double-apply
        nextDecisions[basedOnHistoricalId] = 'skipped';
        nextTimestamps[basedOnHistoricalId] = new Date().toISOString();
      }
      return {
        ...prev,
        decisions: nextDecisions,
        decisionTimestamps: nextTimestamps,
        customTrades: [...prev.customTrades, trade],
      };
    });
    setToastMessage(t('Executed manual trade: {title}', { title: trade.title }));
  };

  const handleDeleteCustomTrade = (customTradeId: string) => {
    setState((prev) => ({
      ...prev,
      customTrades: prev.customTrades.filter((ct) => ct.id !== customTradeId),
    }));
    setToastMessage(t('Removed custom trade and recalculated rosters.'));
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jordan-era-save-${state.activeSeason}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setToastMessage(t('Exported league ledger backup.'));
  };

  const handleImportJson = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<LeagueLedgerState>;
        setState({
          activeSeason: parsed.activeSeason ?? '1991-92',
          decisions: parsed.decisions ?? {},
          decisionTimestamps: parsed.decisionTimestamps ?? {},
          retirementDecisions: parsed.retirementDecisions ?? {},
          retirementTimestamps: parsed.retirementTimestamps ?? {},
          manualRetirements: parsed.manualRetirements ?? {},
          customTrades: Array.isArray(parsed.customTrades) ? parsed.customTrades : [],
          customPlayers: Array.isArray(parsed.customPlayers) ? parsed.customPlayers : [],
          usingCustomBaseRoster: parsed.usingCustomBaseRoster ?? true,
          includePreTipoffTrades: Boolean(parsed.includePreTipoffTrades),
        });
        setToastMessage(t('Imported league ledger backup.'));
      } catch {
        setToastMessage(t('Could not read backup file. Please select a valid JSON export.'));
      }
    };
    reader.readAsText(file);
  };

  const handleSetRetirementDecision = (
    retirementId: string,
    status: TradeDecisionStatus
  ) => {
    setState((prev) => {
      const nextDecisions = { ...(prev.retirementDecisions ?? {}) };
      const nextTimestamps = { ...(prev.retirementTimestamps ?? {}) };
      if (status === 'pending') {
        delete nextDecisions[retirementId];
        delete nextTimestamps[retirementId];
      } else {
        nextDecisions[retirementId] = status;
        nextTimestamps[retirementId] = new Date().toISOString();
      }
      return {
        ...prev,
        retirementDecisions: nextDecisions,
        retirementTimestamps: nextTimestamps,
      };
    });
  };

  const handleManualRetirePlayer = (playerId: string, teamId: string) => {
    const player = resolvePlayer(playerId, state.customPlayers);
    const displayDate = formatDate(new Date().toISOString());

    setState((prev) => ({
      ...prev,
      manualRetirements: {
        ...(prev.manualRetirements ?? {}),
        [playerId]: {
          playerId,
          season: prev.activeSeason,
          retiredFromTeamId: teamId,
          displayDate,
          note: t('Manually retired from {team} in {season}.', { team: teamId, season: prev.activeSeason }),
        },
      },
      retirementTimestamps: {
        ...(prev.retirementTimestamps ?? {}),
        [`manual:${playerId}`]: new Date().toISOString(),
      },
    }));
    setToastMessage(t('Retired {player} from {team}.', { player: player ? player.name : playerId, team: teamId }));
  };

  const handleRemoveManualRetirement = (playerId: string) => {
    const player = resolvePlayer(playerId, state.customPlayers);
    setState((prev) => {
      const nextManual = { ...(prev.manualRetirements ?? {}) };
      const nextTimestamps = { ...(prev.retirementTimestamps ?? {}) };
      delete nextManual[playerId];
      delete nextTimestamps[`manual:${playerId}`];
      return {
        ...prev,
        manualRetirements: nextManual,
        retirementTimestamps: nextTimestamps,
      };
    });
    setToastMessage(t('Restored {player} to active roster.', { player: player ? player.name : playerId }));
  };

  const handleRestoreRetiredPlayer = (entry: RetiredPlayerEntry) => {
    setState((prev) => {
      const nextManual = { ...(prev.manualRetirements ?? {}) };
      const nextDecisions = { ...(prev.retirementDecisions ?? {}) };
      const nextTimestamps = { ...(prev.retirementTimestamps ?? {}) };

      delete nextManual[entry.player.id];
      delete nextTimestamps[`manual:${entry.player.id}`];

      for (const ret of HISTORICAL_RETIREMENTS) {
        if (ret.playerId === entry.player.id && nextDecisions[ret.id] === 'executed') {
          delete nextDecisions[ret.id];
          delete nextTimestamps[ret.id];
        }
      }

      return {
        ...prev,
        manualRetirements: nextManual,
        retirementDecisions: nextDecisions,
        retirementTimestamps: nextTimestamps,
      };
    });
    setToastMessage(t('Restored {player} to {team}.', { player: entry.player.name, team: entry.retiredFromTeamId }));
  };

  const handleAddCustomPlayer = (player: Player) => {
    setState((prev) => ({
      ...prev,
      customPlayers: [...(prev.customPlayers ?? []), player],
    }));
    setToastMessage(t('Added {player} to {team}.', { player: player.name, team: player.originTeamId }));
  };

  const handleRemoveCustomPlayer = (playerId: string) => {
    setState((prev) => ({
      ...prev,
      customPlayers: (prev.customPlayers ?? []).filter((p) => p.id !== playerId),
    }));
    setToastMessage(t('Removed custom player.'));
  };

  const handleConfirmReset = () => {
    setState(DEFAULT_STATE);
    setSelectedTeamFilter('ALL');
    setResetConfirmOpen(false);
    setToastMessage(t('Reset all decisions back to untouched 2K27 1991–92 rosters.'));
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenCustomTrade={handleOpenBlankCustomTrade}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
      />

      <div className="flex-1 max-w-[1440px] w-full mx-auto flex">
        <Sidebar
          state={state}
          onSelectSeason={(season) =>
            setState((prev) => ({ ...prev, activeSeason: season }))
          }
          selectedTeamFilter={selectedTeamFilter}
          onSelectTeamFilter={setSelectedTeamFilter}
          onExportJson={handleExportJson}
          onImportJson={handleImportJson}
          onResetLedger={() => setResetConfirmOpen(true)}
          isOpenMobile={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
          <SeasonSwitcher
            state={state}
            onSelectSeason={(season) => setState((prev) => ({ ...prev, activeSeason: season }))}
          />
          {!isInstalled && (isInstallable || isIOS) && !installBannerDismissed && (
            <div className="lg:hidden mb-4 bg-white border border-slate-200 rounded-lg px-4 py-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-900">
                  {t('Install as Mobile App')}
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  {t('Works offline next to NBA 2K27')}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <PWAInstallButton variant="compact" />
                <button
                  type="button"
                  onClick={() => setInstallBannerDismissed(true)}
                  aria-label={t('Dismiss install banner')}
                  className="min-w-9 min-h-9 inline-flex items-center justify-center rounded-md text-xs text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {t('Hide')}
                </button>
              </div>
            </div>
          )}
          {activeTab === 'queue' && (
            <TradeQueueView
              state={state}
              selectedTeamFilter={selectedTeamFilter}
              onClearTeamFilter={() => setSelectedTeamFilter('ALL')}
              onSetDecision={handleSetDecision}
              onCustomizeTrade={handleCustomizeHistoricalTrade}
            />
          )}

          {activeTab === 'retirements' && (
            <RetirementQueueView
              state={state}
              selectedTeamFilter={selectedTeamFilter}
              onClearTeamFilter={() => setSelectedTeamFilter('ALL')}
              onSetRetirementDecision={handleSetRetirementDecision}
            />
          )}

          {activeTab === 'rosters' && (
            <LeagueRostersView
              state={state}
              initialTeamId={selectedTeamFilter}
              onInitiateTradeForPlayer={handleInitiateTradeForPlayer}
              onJumpToTeamTrades={(teamId) => {
                setSelectedTeamFilter(teamId);
                setActiveTab('queue');
              }}
              onAddCustomPlayer={handleAddCustomPlayer}
              onRemoveCustomPlayer={handleRemoveCustomPlayer}
              onManualRetirePlayer={handleManualRetirePlayer}
              onRestoreRetiredPlayer={handleRestoreRetiredPlayer}
            />
          )}

          {activeTab === 'log' && (
            <TransactionLogView
              state={state}
              onSetDecision={handleSetDecision}
              onDeleteCustomTrade={handleDeleteCustomTrade}
              onSetRetirementDecision={handleSetRetirementDecision}
              onRemoveManualRetirement={handleRemoveManualRetirement}
              onGoToQueue={() => setActiveTab('queue')}
            />
          )}

          {activeTab === 'timeline' && (
            <TimelineView
              state={state}
              onJumpToSeasonQueue={(season) => {
                setState((prev) => ({ ...prev, activeSeason: season }));
                setActiveTab('queue');
              }}
            />
          )}
        </main>
      </div>

      {/* Mobile Fixed Thumb-Zone Navigation */}
      <MobileBottomNav activeTab={activeTab} onSelectTab={setActiveTab} />

      {/* Custom Trade Modal */}
      <CustomTradeModal
        isOpen={customModalOpen}
        state={state}
        seed={customTradeSeed}
        onClose={() => setCustomModalOpen(false)}
        onSubmitCustomTrade={handleSubmitCustomTrade}
      />

      {/* In-app Reset Confirmation Dialog (no window.confirm) */}
      {resetConfirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="bg-white border border-slate-200 rounded-t-2xl sm:rounded-lg max-w-md w-full p-6 space-y-4">
            <h2
              id="reset-dialog-title"
              className="font-display text-lg font-bold text-slate-900"
            >
              {t('Reset to 2K27 Starting Baseline?')}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t('This clears all executed, skipped, custom trade, and retirement decisions and restores every franchise to its untouched 1991–92 2K27 Jordan Era starting roster.')}
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="px-4 py-2 min-h-11 sm:min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer"
              >
                {t('Cancel')}
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-4 py-2 min-h-11 sm:min-h-9 rounded-md bg-red-700 hover:bg-red-800 text-white text-xs font-medium cursor-pointer"
              >
                {t('Confirm Reset')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Offline Connectivity Banner */}
      <OfflineIndicator />

      {/* Subtle Action Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-20 lg:bottom-5 right-4 sm:right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-md text-xs font-medium shadow-sm"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
