import AdminActionCard from './AdminActionCard';
export default function ActionGrid({actions}){return <div className="admin-action-grid">{actions.map(action=><AdminActionCard action={action} key={action.title}/>)}</div>}
