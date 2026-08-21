import {useEffect,useState} from 'react';
import PageHeader from '../components/PageHeader';
import PageFillerExtra from '../components/PageFillerExtra';
import {getAccount} from '../services/api';

export default function AccountDetails(){
  const [account,setAccount]=useState(null);const [message,setMessage]=useState('Loading your account…');
  const token=JSON.parse(sessionStorage.getItem('hazard_session')||'{}').token;
  useEffect(()=>{getAccount(token).then(({data})=>{setAccount(data.user);setMessage('');}).catch(error=>setMessage(error.response?.data?.message||'Unable to load your account.'));},[token]);
  return <main className="account-full-page"><PageHeader title="Account details"/><p className="page-description">Your personal account information is visible only to you.</p><section className="panel record-table">{account?<div className="table-scroll"><table><tbody><tr><th>Full name</th><td>{account.name}</td></tr><tr><th>Email address</th><td>{account.email}</td></tr><tr><th>Phone number</th><td>{account.phone||'—'}</td></tr><tr><th>Role</th><td>{account.role}</td></tr><tr><th>Created at</th><td>{account.created_at?new Date(account.created_at).toLocaleString():'—'}</td></tr></tbody></table></div>:<p className="no-records">{message}</p>}</section><PageFillerExtra type="default"/></main>;
}
