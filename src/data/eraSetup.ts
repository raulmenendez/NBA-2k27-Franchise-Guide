import { ERA } from './era';

export type Tone = 'off' | 'on' | 'neutral';

export interface SettingRow {
  menu: string;
  setting: string;
  value: string;
  tone: Tone;
  why: string;
}

export const CONTROL_SETTINGS: SettingRow[] = [
  {
    menu: 'Trade',
    setting: 'CPU Trades',
    value: 'OFF',
    tone: 'off',
    why: 'Completely blocks AI-to-AI trades so teams never swap away stars, role players, or draft picks without you.',
  },
  {
    menu: 'Trade',
    setting: 'Trade Override',
    value: 'ON',
    tone: 'on',
    why: 'Forces every historical 2-team or 3-team deal through regardless of AI trade logic or team interest.',
  },
  {
    menu: 'Trade',
    setting: 'Trade Approval',
    value: 'ON',
    tone: 'on',
    why: 'Commissioner safety gate—even if CPU Trades are toggled on later, every proposed trade requires your approval.',
  },
  {
    menu: 'Trade',
    setting: 'Financial Trade Rules',
    value: 'OFF',
    tone: 'neutral',
    why: 'Prevents salary-matching percentages and base-year exceptions from blocking the era’s real contracts and lopsided deals.',
  },
  {
    menu: 'Trade',
    setting: 'Recently Signed / Drafted Locks',
    value: 'OFF',
    tone: 'neutral',
    why: 'Disables 30-day/60-day & Dec 15 waits so draft-night swaps (Webber/Penny, Kobe/Divac) execute immediately.',
  },
  {
    menu: 'Trade',
    setting: 'Stepien Rule',
    value: 'OFF',
    tone: 'neutral',
    why: 'Prevents future consecutive first-round pick restrictions from rejecting multi-pick historical trades.',
  },
  {
    menu: 'Trade',
    setting: 'Trade Deadline',
    value: 'ON (Historical)',
    tone: 'neutral',
    why: 'Keeps February deadlines authentic; temporarily set OFF only if you need to process a missed deal after the deadline.',
  },
];

/** Trade & commissioner settings, with the rows whose wording depends on the active era. */
export function eraControlSettings(): SettingRow[] {
  return [
    ...CONTROL_SETTINGS,
    {
      menu: 'Team',
      setting: 'User Team Control',
      value: ERA.guide.teamControlValue,
      tone: 'neutral',
      why: 'Full commissioner control for trades, releases, and retirements; keep CPU Auto-Manage ON for Lineups/Scouting if desired.',
    },
    {
      menu: 'Rules',
      setting: 'Rule Changes & Expansion',
      value: 'Manual / Approve',
      tone: 'neutral',
      why: ERA.guide.rulesWhy,
    },
  ];
}

/** Team Automation settings (MyNBA Settings > Team Automation), applied to every team. */
export function automationSettings(): (SettingRow & { whyVars?: Record<string, string> })[] {
  return [
    {
      menu: 'Lineups & Minutes',
      setting: 'Lineups & Minutes',
      value: 'AUTO (CPU Managed)',
      tone: 'on',
      why: 'The CPU keeps rotations, starters, and minutes realistic after every trade, injury, or signing.',
    },
    {
      menu: 'Sign Free Agents',
      setting: 'Sign Free Agents',
      value: 'MANUAL (Crucial)',
      tone: 'off',
      why: 'Stops the CPU from signing random free agents; you replicate real signings from the **Signings** tab.',
    },
    {
      menu: 'Contract Extensions',
      setting: 'Contract Extensions',
      value: 'MANUAL',
      tone: 'off',
      why: 'Prevents re-signings that never happened, so historical free agents actually reach the market.',
    },
    {
      menu: 'Training',
      setting: 'Training & Attribute Progression',
      value: 'AUTO',
      tone: 'on',
      why: 'Lets player ratings rise and decline naturally with age without weekly micromanagement.',
    },
    {
      menu: 'Staff',
      setting: 'Staff Hiring & Firing',
      value: 'MANUAL',
      tone: 'off',
      why: 'Protects legendary coaches ({coaches}) from being fired by CPU logic.',
      whyVars: { coaches: ERA.guide.coaches },
    },
    {
      menu: 'Scouting',
      setting: 'Scouting & Draft Prep',
      value: 'AUTO',
      tone: 'on',
      why: 'The CPU handles scouting boards; you only step in to sync draft-night trades.',
    },
    {
      menu: 'Game Planning',
      setting: 'Game Planning & Playbooks',
      value: 'AUTO',
      tone: 'on',
      why: 'Teams keep their identity and playbooks without manual setup every game.',
    },
    {
      menu: 'Relocation',
      setting: 'Relocation & Rebranding',
      value: 'OFF / MANUAL',
      tone: 'neutral',
      why: ERA.guide.relocationWhy,
    },
  ];
}

export const GAME_SPEED_TIP =
  'For user-played games in the 90s and 00s, set **Game Speed between 42 and 45**. It removes the arcade-style sprinting of default settings, forces half-court sets, and lands team scoring around **92–98 PPG**, matching the era.';
