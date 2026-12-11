import { SeasonId, Team } from '../types/nba';

export const SEASONS: { id: SeasonId; label: string; shortLabel: string; eraNote: string }[] = [
  {
    id: '1991-92',
    label: '1991–92 Season (Start)',
    shortLabel: '1991–92',
    eraNote: 'NBA 2K27 Jordan Era Opening Night (Nov 1991): Bird on Boston, Magic on LAL, Barkley on Philly; Bulls chase repeat through Hopson/Hansen, Bailey/Corbin, and deadline deals.',
  },
  {
    id: '1992-offseason',
    label: '1992 Offseason',
    shortLabel: '92 Off',
    eraNote: 'Summer 1992 overhaul: Barkley to PHX, Mark Jackson 3-team deal, Blackman to NYK, Blaylock to ATL, Salley to MIA.',
  },
  {
    id: '1992-93',
    label: '1992–93 Season',
    shortLabel: '1992–93',
    eraNote: 'Bulls chase first three-peat; Sam Perkins to Seattle at the deadline.',
  },
  {
    id: '1993-94',
    label: '1993–94 Season',
    shortLabel: '1993–94',
    eraNote: 'Webber/Penny draft swap, Rodman to Spurs, Hornacek to Jazz, Dominique for Manning.',
  },
  {
    id: '1994-95',
    label: '1994–95 Season',
    shortLabel: '1994–95',
    eraNote: 'Mark Jackson to Pacers, Webber to Bullets, Drexler to Houston for title repeat.',
  },
  {
    id: '1995-96',
    label: '1995–96 Season',
    shortLabel: '1995–96',
    eraNote: 'Expansion (TOR & VAN), Rodman to Bulls, Mourning & Tim Hardaway to Miami.',
  },
  {
    id: '1996-97',
    label: '1996–97 Season',
    shortLabel: '1996–97',
    eraNote: 'Kobe/Divac, Barkley to Rockets, Larry Johnson to Knicks, Kidd to Phoenix.',
  },
  {
    id: '1997-98',
    label: '1997–98 Season',
    shortLabel: '1997–98',
    eraNote: 'The Last Dance: Kemp/Vin Baker 3-team deal, Stoudamire to Portland, Webber to Kings.',
  },
  {
    id: '1998-99',
    label: '1998–99 Season',
    shortLabel: '1998–99',
    eraNote: 'Post-Jordan reset: Carter/Jamison & Dirk/Nash draft swaps, Pippen to HOU, Sprewell to NYK, Marbury to NJN.',
  },
  {
    id: '1999-00',
    label: '1999–00 Season',
    shortLabel: '1999–00',
    eraNote: 'Penny to Phoenix, Steve Francis to Houston, Pippen to Portland, Kukoc to Philadelphia.',
  },
  {
    id: '2000-01',
    label: '2000–01 Season',
    shortLabel: '2000–01',
    eraNote: 'Grant Hill & McGrady to Orlando, Ben Wallace to Detroit, Ewing 4-team trade, Mutombo to Sixers.',
  },
  {
    id: '2001-02',
    label: '2001–02 Season',
    shortLabel: '2001–02',
    eraNote: 'Kidd/Marbury swap, Bibby to Kings, Gasol/Brand draft trades, Artest & Jalen Rose deadline swap.',
  },
];

export const TEAMS_1992: Team[] = [
  // Eastern Conference — Atlantic
  { id: 'BOS', city: 'Boston', name: 'Celtics', conference: 'East', division: 'Atlantic', primaryColor: '#007A33', secondaryColor: '#BA9653' },
  { id: 'MIA', city: 'Miami', name: 'Heat', conference: 'East', division: 'Atlantic', primaryColor: '#98002E', secondaryColor: '#F9A01B' },
  { id: 'NJN', city: 'New Jersey', name: 'Nets', conference: 'East', division: 'Atlantic', primaryColor: '#002A60', secondaryColor: '#C62B3A' },
  { id: 'NYK', city: 'New York', name: 'Knicks', conference: 'East', division: 'Atlantic', primaryColor: '#006BB6', secondaryColor: '#F58426' },
  { id: 'ORL', city: 'Orlando', name: 'Magic', conference: 'East', division: 'Atlantic', primaryColor: '#0077C0', secondaryColor: '#000000' },
  { id: 'PHI', city: 'Philadelphia', name: '76ers', conference: 'East', division: 'Atlantic', primaryColor: '#ED174C', secondaryColor: '#006BB6' },
  { id: 'WAS', city: 'Washington', name: 'Bullets', conference: 'East', division: 'Atlantic', primaryColor: '#E31837', secondaryColor: '#002B5C' },

  // Eastern Conference — Central
  { id: 'ATL', city: 'Atlanta', name: 'Hawks', conference: 'East', division: 'Central', primaryColor: '#E03A3E', secondaryColor: '#FFCD00' },
  { id: 'CHA', city: 'Charlotte', name: 'Hornets', conference: 'East', division: 'Central', primaryColor: '#00788C', secondaryColor: '#1D1160' },
  { id: 'CHI', city: 'Chicago', name: 'Bulls', conference: 'East', division: 'Central', primaryColor: '#CE1141', secondaryColor: '#000000' },
  { id: 'CLE', city: 'Cleveland', name: 'Cavaliers', conference: 'East', division: 'Central', primaryColor: '#E35205', secondaryColor: '#002D62' },
  { id: 'DET', city: 'Detroit', name: 'Pistons', conference: 'East', division: 'Central', primaryColor: '#C8102E', secondaryColor: '#1D42BA' },
  { id: 'IND', city: 'Indiana', name: 'Pacers', conference: 'East', division: 'Central', primaryColor: '#002D62', secondaryColor: '#FDBB30' },
  { id: 'MIL', city: 'Milwaukee', name: 'Bucks', conference: 'East', division: 'Central', primaryColor: '#00471B', secondaryColor: '#702F8A' },

  // Western Conference — Midwest
  { id: 'DAL', city: 'Dallas', name: 'Mavericks', conference: 'West', division: 'Midwest', primaryColor: '#00538C', secondaryColor: '#00843D' },
  { id: 'DEN', city: 'Denver', name: 'Nuggets', conference: 'West', division: 'Midwest', primaryColor: '#0E2240', secondaryColor: '#FEC524' },
  { id: 'HOU', city: 'Houston', name: 'Rockets', conference: 'West', division: 'Midwest', primaryColor: '#CE1141', secondaryColor: '#FDBB30' },
  { id: 'MIN', city: 'Minnesota', name: 'Timberwolves', conference: 'West', division: 'Midwest', primaryColor: '#0C2340', secondaryColor: '#00843D' },
  { id: 'SAS', city: 'San Antonio', name: 'Spurs', conference: 'West', division: 'Midwest', primaryColor: '#000000', secondaryColor: '#00B2A9' },
  { id: 'UTA', city: 'Utah', name: 'Jazz', conference: 'West', division: 'Midwest', primaryColor: '#3E2680', secondaryColor: '#00824B' },

  // Western Conference — Pacific
  { id: 'GSW', city: 'Golden State', name: 'Warriors', conference: 'West', division: 'Pacific', primaryColor: '#006BB6', secondaryColor: '#FDB927' },
  { id: 'LAC', city: 'Los Angeles', name: 'Clippers', conference: 'West', division: 'Pacific', primaryColor: '#C8102E', secondaryColor: '#1D428A' },
  { id: 'LAL', city: 'Los Angeles', name: 'Lakers', conference: 'West', division: 'Pacific', primaryColor: '#552583', secondaryColor: '#FDB927' },
  { id: 'PHX', city: 'Phoenix', name: 'Suns', conference: 'West', division: 'Pacific', primaryColor: '#1D1160', secondaryColor: '#E56020' },
  { id: 'POR', city: 'Portland', name: 'Trail Blazers', conference: 'West', division: 'Pacific', primaryColor: '#E03A3E', secondaryColor: '#000000' },
  { id: 'SAC', city: 'Sacramento', name: 'Kings', conference: 'West', division: 'Pacific', primaryColor: '#5A2D81', secondaryColor: '#63727A' },
  { id: 'SEA', city: 'Seattle', name: 'SuperSonics', conference: 'West', division: 'Pacific', primaryColor: '#00653A', secondaryColor: '#FFC200' },

  // 1995-96 NBA Expansion Franchises
  { id: 'TOR', city: 'Toronto', name: 'Raptors', conference: 'East', division: 'Central', primaryColor: '#CE1141', secondaryColor: '#753BBD', expansionSeason: '1995-96' },
  { id: 'VAN', city: 'Vancouver', name: 'Grizzlies', conference: 'West', division: 'Midwest', primaryColor: '#00B2A9', secondaryColor: '#8B4513', expansionSeason: '1995-96' },
];

export const TEAM_MAP: Record<string, Team> = Object.fromEntries(
  TEAMS_1992.map((t) => [t.id, t])
);
