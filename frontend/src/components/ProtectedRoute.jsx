import { Navigate, Outlet } from 'react-router-dom';
export default function ProtectedRoute(){return localStorage.getItem('samadhanSetuToken') ? <Outlet/> : <Navigate to="/login" replace/>;}
