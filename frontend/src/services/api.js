import axios from 'axios';

export const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:5000/api',timeout:8000});
const authHeaders=token=>({headers:{Authorization:`Bearer ${token}`}});
export const checkHealth=()=>api.get('/health');
export const login=data=>api.post('/auth/login',data);
export const register=data=>api.post('/auth/register',data);
export const getAccount=token=>api.get('/auth/account',authHeaders(token));
export const getAccounts=token=>api.get('/auth/accounts',authHeaders(token));
export const deleteAccount=(id,token)=>api.delete(`/auth/accounts/${id}`,authHeaders(token));
export const updateAccount=(data,token)=>api.put('/auth/account',data,authHeaders(token));
export const getOverview=token=>api.get('/dashboard/overview',authHeaders(token));
export const getAdminOverview=token=>api.get('/dashboard/admin/overview',authHeaders(token));
export const getLiveRecords=(resource,token)=>api.get(`/dashboard/records/${resource}`,authHeaders(token));
export const getRiskMapRecords=token=>api.get('/dashboard/risk-map',authHeaders(token));
export const createIncident=(data,token)=>api.post('/incidents',data,authHeaders(token));
