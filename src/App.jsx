import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DashboardProvider } from './context/DashboardContext';
import { ReportProvider } from './context/ReportContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Appointments from './pages/Appointments';
import PatientsList from './pages/PatientsList';
import PatientRecordDetail from './pages/PatientRecordDetail';
import LabTests from './pages/LabTests';
import Imaging from './pages/Imaging';
import FollowUps from './pages/FollowUps';
import DietPlanning from './pages/DietPlanning';

export default function App() {
  return (
    <DashboardProvider>
      <ReportProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/patients" element={<PatientsList />} />
              <Route path="/patient-records" element={<PatientRecordDetail />} />
              <Route path="/patient-records/:id" element={<PatientRecordDetail />} />
              <Route path="/lab-tests" element={<LabTests />} />
              <Route path="/imaging" element={<Imaging />} />
              <Route path="/follow-ups" element={<FollowUps />} />
              <Route path="/diet-planning" element={<DietPlanning />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </ReportProvider>
    </DashboardProvider>
  );
}
