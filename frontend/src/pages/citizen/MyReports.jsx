import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getReports } from '../../utils/reports';
import '../../App.css';
function MyReports() {
 const [reports,setReports]=useState([]); const [loading,setLoading]=useState(true); const [error,setError]=useState('');
 useEffect(()=>{ getReports().then(setReports).catch(e=>setError(e.message)).finally(()=>setLoading(false)); },[]);
 const count=status=>reports.filter(r=>r.status===status).length;
 return <section className="my-reports-page"><div className="reports-header"><div><p className="reports-eyebrow">CITIZEN PORTAL</p><h1>My Reports</h1><p>Track your submitted problems and their progress.</p></div><Link to="/report-problem" className="btn btn-primary">+ Report a Problem</Link></div><div className="reports-summary"><div className="report-stat"><span>Total Reports</span><h2>{reports.length}</h2></div><div className="report-stat"><span>Under Review</span><h2>{count('Under Review')}</h2></div><div className="report-stat"><span>Verified</span><h2>{count('Verified')}</h2></div><div className="report-stat"><span>Completed</span><h2>{count('Completed')}</h2></div></div><div className="reports-list"><h2>Your Submitted Reports</h2>{loading?<p>Loading your reports...</p>:error?<p className="form-message" role="alert">{error} <Link to="/login">Login</Link></p>:reports.length===0?<p>You have not submitted any reports yet.</p>:reports.map(report=><article className="report-card" key={report._id}><div className="report-card-info"><span className="report-id">{report._id}</span><h3>{report.title}</h3><p>{report.category} · Submitted on {new Date(report.createdAt).toLocaleDateString('en-IN')}</p></div><div className="report-card-action"><span className={`report-status status-${report.status.toLowerCase().replaceAll(' ','-')}`}>{report.status}</span><Link to={`/my-reports/${report._id}`} className="view-details-link">View Details →</Link></div></article>)}</div></section>;
}
export default MyReports;
