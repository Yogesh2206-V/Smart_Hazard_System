import AdminStatCard from './AdminStatCard';
export default function AdminOverview({metrics}){return <section className="admin-stat-grid">{metrics.map(metric=><AdminStatCard metric={metric} key={metric.label}/>)}</section>}
