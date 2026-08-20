import { useCallback, useEffect, useState } from 'react';
import { getAccounts, getAdminOverview, getLiveRecords, getOverview } from '../../../services/api';

const emptyMetrics = [{ label: 'Reported incidents', value: 0, tone: 'orange' }, { label: 'Active alerts', value: 0, tone: 'red' }, { label: 'Open shelters', value: 0, tone: 'green' }, { label: 'Available responders', value: 0, tone: 'blue' }];
const initialState = { loading: true, error: '', accounts: [], incidents: [], metrics: emptyMetrics, teams: [], events: [] };

export default function useAdminData(token) {
  const [state, setState] = useState(initialState);
  const reload = useCallback(async () => {
    setState((current) => ({ ...current, loading: true, error: '' }));
    const [accountsResult, incidentsResult, overviewResult, adminResult] = await Promise.allSettled([getAccounts(token), getLiveRecords('incidents', token), getOverview(token), getAdminOverview(token)]);
    const failed = [accountsResult, incidentsResult, overviewResult, adminResult].some((result) => result.status === 'rejected');
    setState({ loading: false, error: failed ? 'Some live data could not be loaded. Showing the available dashboard content.' : '', accounts: accountsResult.status === 'fulfilled' ? accountsResult.value.data.users ?? [] : [], incidents: incidentsResult.status === 'fulfilled' ? incidentsResult.value.data.records ?? [] : [], metrics: overviewResult.status === 'fulfilled' ? overviewResult.value.data.metrics ?? emptyMetrics : emptyMetrics, teams: adminResult.status === 'fulfilled' ? adminResult.value.data.teams ?? [] : [], events: adminResult.status === 'fulfilled' ? adminResult.value.data.events ?? [] : [] });
  }, [token]);
  useEffect(() => { reload(); }, [reload]);
  return { ...state, reload };
}
