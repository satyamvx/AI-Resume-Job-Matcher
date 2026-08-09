import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import CandidateDashboard from './CandidateDashboard';
import RecruiterDashboard from './RecruiterDashboard';
export default function Dashboard() { const { user } = useAuth(); if (!user) return <Navigate to="/login" replace />; return user.role === 'candidate' ? <CandidateDashboard /> : <RecruiterDashboard />; }
