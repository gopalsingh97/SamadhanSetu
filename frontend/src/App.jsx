import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/public/Home';
import About from './pages/public/About';
import HowItWorks from './pages/public/HowItWorks';
import Contact from './pages/public/Contact';
import ReportDetails from './pages/citizen/ReportDetails';
import ReportProblem from './pages/citizen/ReportProblem';
import CitizenDashboard from './pages/citizen/CitizenDashboard';
import MyReports from './pages/citizen/MyReports';
import Login from './pages/citizen/Login';
import Signup from './pages/citizen/Signup';
function App(){return <BrowserRouter><Routes><Route element={<PublicLayout/>}><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/how-it-works" element={<HowItWorks/>}/><Route path="/contact" element={<Contact/>}/><Route path="/login" element={<Login/>}/><Route path="/signup" element={<Signup/>}/><Route element={<ProtectedRoute/>}><Route path="/my-reports" element={<MyReports/>}/><Route path="/my-reports/:id" element={<ReportDetails/>}/><Route path="/citizen-dashboard" element={<CitizenDashboard/>}/><Route path="/report-problem" element={<ReportProblem/>}/></Route></Route></Routes></BrowserRouter>;}
export default App;
