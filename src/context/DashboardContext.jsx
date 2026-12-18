import { createContext, useContext, useState } from 'react';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_PATIENT_RECORDS,
  INITIAL_LAB_TESTS,
  INITIAL_IMAGING_STUDIES,
  INITIAL_FOLLOWUPS,
  INITIAL_DIET_PLANS,
} from '../data/cardiologyData';

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [patientRecords, setPatientRecords] = useState(INITIAL_PATIENT_RECORDS);
  const [labTests, setLabTests] = useState(INITIAL_LAB_TESTS);
  const [imagingStudies, setImagingStudies] = useState(INITIAL_IMAGING_STUDIES);
  const [followUps, setFollowUps] = useState(INITIAL_FOLLOWUPS);
  const [dietPlans, setDietPlans] = useState(INITIAL_DIET_PLANS);
  const [selectedPatientId, setSelectedPatientId] = useState('p2');
  const [alerts, setAlerts] = useState([
    {
      id: 'a1',
      title: 'Elevated Troponin / Angina',
      description: 'Sudden chest tightness, radiating left arm pain, or dyspnea requires immediate ECG & cardiology attention.',
      severity: 'high',
      acknowledged: false,
    },
    {
      id: 'a2',
      title: 'Blood Pressure Spike',
      description: 'Sustained systolic BP > 160 mmHg or orthostatic dizziness requires antihypertensive review.',
      severity: 'medium',
      acknowledged: false,
    },
    {
      id: 'a3',
      title: 'DAPT & NSAID Precaution',
      description: 'Avoid ibuprofen/diclofenac alongside dual antiplatelet therapy to prevent GI bleeding.',
      severity: 'info',
      acknowledged: false,
    },
  ]);

  const updateAppointmentStatus = (id, status) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status } : apt))
    );
  };

  const addPatientRecord = (record) => {
    const newId = `p${Date.now()}`;
    setPatientRecords((prev) => [{ ...record, id: newId }, ...prev]);
    setAppointments((prev) => [
      ...prev,
      {
        id: newId,
        queueNo: prev.length + 1,
        name: record.name,
        visit: record.condition,
        age: Number(record.age) || 45,
        gender: record.gender,
        uhid: `1234-5678-${Math.floor(1000 + Math.random() * 9000)}-11`,
        time: '04:30 Pm',
        date: '16.03.2026',
        status: 'Upcoming',
        priority: 'Low',
        checkedIn: false,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&crop=face',
        phone: record.phone,
        bloodGroup: 'O positive',
        mrn: `CR-24-${Math.floor(10000 + Math.random() * 90000)}`,
        dob: '10 Jan 1980',
        lvef: '56%',
        nyha: 'Class I',
        bp: '126/80',
        hr: '72 bpm',
        riskTags: [record.condition],
        allergy: 'None',
      },
    ]);
  };

  const updatePatientRecordStatus = (id, status) => {
    setPatientRecords((prev) =>
      prev.map((rec) => (rec.id === id ? { ...rec, status } : rec))
    );
  };

  const deletePatientRecord = (id) => {
    setPatientRecords((prev) => prev.filter((rec) => rec.id !== id));
  };

  const addAlert = (alert) => {
    setAlerts((prev) => [{ ...alert, id: `a-${Date.now()}` }, ...prev]);
  };

  const addLabTest = (test) => {
    setLabTests((prev) => [{ ...test, id: `L-${100 + prev.length + 1}` }, ...prev]);
  };

  const toggleFollowUpStatus = (id) => {
    setFollowUps((prev) =>
      prev.map((fu) =>
        fu.id === id
          ? { ...fu, status: fu.status === 'Completed' ? 'Scheduled' : 'Completed' }
          : fu
      )
    );
  };

  return (
    <DashboardContext.Provider
      value={{
        appointments,
        updateAppointmentStatus,
        patientRecords,
        addPatientRecord,
        updatePatientRecordStatus,
        deletePatientRecord,
        labTests,
        addLabTest,
        imagingStudies,
        setImagingStudies,
        followUps,
        toggleFollowUpStatus,
        dietPlans,
        setDietPlans,
        selectedPatientId,
        setSelectedPatientId,
        alerts,
        setAlerts,
        addAlert,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error('useDashboard must be used within DashboardProvider');
  return ctx;
}
