import { statusTone } from '../utils/statusTone';

export default function ResponseTeamList({ teams = [] }) {
  if (!teams.length) return <p className="admin-empty">No response teams are currently listed.</p>;

  return <div className="response-team-list">{teams.map((team) => <article key={team.id ?? team.name}><div><h3>{team.name}</h3><p>{team.coverage||[team.type,team.vehicle].filter(Boolean).join(' · ')||'Response team'}</p>{team.activeCalls != null && <small>{team.activeCalls} active call{team.activeCalls === 1 ? '' : 's'}</small>}</div><span className={statusTone(team.status)}>{team.status}</span></article>)}</div>;
}
