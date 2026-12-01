import { apiRequest } from './api';

export async function getReports() {
  const data = await apiRequest('/api/reports');
  return data.reports || [];
}
export async function getReport(id) {
  const data = await apiRequest(`/api/reports/${encodeURIComponent(id)}`);
  return data.report;
}
export async function saveReport(report) {
  const data = await apiRequest('/api/reports', { method: 'POST', body: JSON.stringify(report) });
  return data.report;
}
