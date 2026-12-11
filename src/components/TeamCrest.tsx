import { TEAM_MAP } from '../data/teams1992';

interface TeamCrestProps {
  teamId: string;
  size?: 'sm' | 'md' | 'lg';
}

export function TeamCrest({ teamId, size = 'md' }: TeamCrestProps) {
  const team = TEAM_MAP[teamId];
  if (!team) return null;

  const dimensions =
    size === 'sm'
      ? 'w-7 h-7 text-[10px]'
      : size === 'lg'
        ? 'w-10 h-10 text-xs'
        : 'w-8 h-8 text-[11px]';

  return (
    <span
      className={`inline-flex items-center justify-center rounded font-mono font-semibold tracking-tight shrink-0 select-none ${dimensions}`}
      style={{
        backgroundColor: team.primaryColor,
        color: '#ffffff',
        boxShadow: `inset 0 -2px 0 ${team.secondaryColor}`,
      }}
      title={`${team.city} ${team.name}`}
      aria-label={`${team.city} ${team.name}`}
    >
      {team.id}
    </span>
  );
}
