import {formatAdminDate} from '../utils/formatAdminDate';

export default function AccountReviewTable({accounts,onDelete,deletingId}){
  return <div className="admin-table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Created</th><th>Actions</th></tr></thead><tbody>{accounts.map(account=><tr key={account.id}><td>{account.name}</td><td>{account.email}</td><td>{account.phone||'—'}</td><td>{account.role}</td><td>{formatAdminDate(account.created_at)}</td><td><button className="delete-account-button" type="button" onClick={()=>onDelete(account)} disabled={deletingId!==null}>{deletingId===account.id?'Deleting…':'Delete'}</button></td></tr>)}</tbody></table></div>;
}
