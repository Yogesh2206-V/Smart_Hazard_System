import {useMemo,useState} from 'react';
import {RefreshCw} from 'lucide-react';
import PageHeader from '../../../components/PageHeader';
import PageFillerExtra from '../../../components/PageFillerExtra';
import {deleteAccount} from '../../../services/api';
import {adminActions} from '../data/adminActions';
import {defaultFilters} from '../data/defaultFilters';
import useAdminData from '../hooks/useAdminData';
import useDebouncedValue from '../hooks/useDebouncedValue';
import AdminTabNav from '../components/AdminTabNav';
import AdminOverview from '../components/AdminOverview';
import ActionGrid from '../components/ActionGrid';
import AccountReviewTable from '../components/AccountReviewTable';
import IncidentQueue from '../components/IncidentQueue';
import ResponseTeamList from '../components/ResponseTeamList';
import AuditTimeline from '../components/AuditTimeline';
import PanelEmptyState from '../components/PanelEmptyState';
import '../styles/admin-panel.css';

export default function AdminControlCenter(){
  const token=JSON.parse(sessionStorage.getItem('hazard_session')||'{}').token;
  const {accounts:allAccounts,error,events,incidents,loading,metrics,reload,teams}=useAdminData(token);
  const [tab,setTab]=useState('Overview');const [filters,setFilters]=useState(defaultFilters);const [deletingId,setDeletingId]=useState(null);const query=useDebouncedValue(filters.query);
  const accounts=useMemo(()=>{const search=query.trim().toLowerCase();return search?allAccounts.filter(account=>[account.name,account.email,account.role].some(value=>String(value??'').toLowerCase().includes(search))):allAccounts},[allAccounts,query]);
  const removeAccount=async account=>{if(!window.confirm(`Delete the account for ${account.name}? This permanently removes the account and its incident records.`))return;setDeletingId(account.id);try{await deleteAccount(account.id,token);reload()}catch(exception){window.alert(exception.response?.data?.message||'Unable to delete the account.')}finally{setDeletingId(null)}};
  return <><PageHeader title="Admin control center"><button className="refresh-button" type="button" onClick={reload} disabled={loading}><RefreshCw className={loading?'spinning':''}/>{loading?'Refreshing…':'Refresh data'}</button></PageHeader><p className="page-description">A responsive workspace for monitoring operations, user accounts, and incoming incident reports.</p><AdminTabNav active={tab} onChange={setTab}/>{error&&<p className="admin-data-notice" role="status">{error}</p>}{tab==='Overview'&&<div className="admin-panel-stack"><AdminOverview metrics={metrics}/><section className="admin-section"><h2>Quick actions</h2><ActionGrid actions={adminActions}/></section><div className="admin-two-column"><section className="admin-section"><h2>Response readiness</h2><ResponseTeamList teams={teams}/></section><section className="admin-section"><h2>Activity log</h2><AuditTimeline events={events}/></section></div></div>}{tab==='Accounts'&&<section className="admin-section"><div className="admin-section-title"><div><h2>Created accounts</h2><p>{accounts.length} matching record{accounts.length===1?'':'s'}</p></div><input value={filters.query} onChange={event=>setFilters(current=>({...current,query:event.target.value}))} placeholder="Search name, email, or role" aria-label="Search accounts"/></div>{accounts.length?<AccountReviewTable accounts={accounts} onDelete={removeAccount} deletingId={deletingId}/>:<PanelEmptyState message="No account record matches this search."/>}</section>}{tab==='Incidents'&&<section className="admin-section"><h2>Recent incident queue</h2><IncidentQueue incidents={incidents}/></section>}<PageFillerExtra type="responders"/></>;
}
