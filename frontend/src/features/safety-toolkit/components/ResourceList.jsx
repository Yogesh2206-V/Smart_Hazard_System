import ResourceCard from './ResourceCard';

export default function ResourceList({resources}){return <div className="resource-list">{resources.map(resource=><ResourceCard key={resource.to} resource={resource}/>)}</div>}
