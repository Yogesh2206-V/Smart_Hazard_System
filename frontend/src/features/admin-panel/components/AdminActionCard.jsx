import {Link} from 'react-router-dom';
export default function AdminActionCard({action}){const Icon=action.icon;return <Link to={action.to} className="admin-action-card"><Icon/><div><h3>{action.title}</h3><p>{action.description}</p></div></Link>}
