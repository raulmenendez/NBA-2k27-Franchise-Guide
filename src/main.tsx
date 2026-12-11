import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import { EraRoot } from './EraRoot';
import './index.css';
import { PreferencesProvider } from './i18n/PreferencesContext';

registerSW({immediate: true});

createRoot(document.getElementById('root')!).render(
  <PreferencesProvider>
    <EraRoot />
  </PreferencesProvider>
);
