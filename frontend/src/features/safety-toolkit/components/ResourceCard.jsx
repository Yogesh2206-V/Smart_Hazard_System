import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';

export default function ResourceCard({resource}){return <article className="resource-card"><h3>{resource.title}</h3><p>{resource.description}</p><Link to={resource.to}>{resource.action}<ArrowUpRight/></Link></article>}
