import {createRoot} from 'react-dom/client';
import { initPwaUpdates } from './pwaUpdate';
import { EraRoot } from './EraRoot';
import './index.css';
import { PreferencesProvider } from './i18n/PreferencesContext';

initPwaUpdates();

createRoot(document.getElementById('root')!).render(
  <PreferencesProvider>
    <EraRoot />
  </PreferencesProvider>
);
