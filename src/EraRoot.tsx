import { useCallback, useEffect, useMemo, useState } from 'react';
import App from './App';
import { setActiveEra } from './data/era';
import { ERA_DATASETS, EraId } from './data/eras';
import { EraContext } from './eraContext';

const ERA_KEY = 'ui-era';

function readEra(): EraId {
  try {
    const stored = localStorage.getItem(ERA_KEY);
    if (stored && stored in ERA_DATASETS) return stored as EraId;
  } catch {
    /* ignore */
  }
  return 'jordan';
}

/**
 * Holds the selected era. Swapping era swaps the active data set and remounts
 * <App>, which then loads that era's own saved ledger (each era saves separately).
 */
export function EraRoot() {
  const [eraId, setEraId] = useState<EraId>(readEra);

  // Must run before <App> renders so every component reads this era's data.
  setActiveEra(eraId);

  useEffect(() => {
    try {
      localStorage.setItem(ERA_KEY, eraId);
    } catch {
      /* ignore */
    }
  }, [eraId]);

  const switchEra = useCallback((id: EraId) => {
    setEraId(id);
    window.scrollTo({ top: 0 });
  }, []);

  const value = useMemo(() => ({ eraId, switchEra }), [eraId, switchEra]);

  return (
    <EraContext.Provider value={value}>
      <App key={eraId} />
    </EraContext.Provider>
  );
}
