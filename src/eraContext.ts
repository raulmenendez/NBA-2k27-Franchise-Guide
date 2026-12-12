import { createContext, useContext } from 'react';
import { EraId } from './data/eras';

export interface EraSwitch {
  eraId: EraId;
  switchEra: (id: EraId) => void;
  /** Shows the start screen with every era. */
  openHome: () => void;
}

export const EraContext = createContext<EraSwitch | null>(null);

export function useEraSwitch(): EraSwitch {
  const ctx = useContext(EraContext);
  if (!ctx) throw new Error('useEraSwitch must be used inside <EraRoot>');
  return ctx;
}
