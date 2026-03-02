import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="patients" element={<div className="animate-fade-in card"><h2>Patients Module</h2><p className="gradient-text">Connected to API Gateway -&gt; Patient Service</p></div>} />
          <Route path="appointments" element={<div className="animate-fade-in card"><h2>Appointments Module</h2><p className="gradient-text">Connected to API Gateway -&gt; Appointment Service</p></div>} />
          <Route path="records" element={<div className="animate-fade-in card"><h2>Medical Records Module</h2><p className="gradient-text">Connected to API Gateway -&gt; Medical Record Service</p></div>} />
          <Route path="pharmacy" element={<div className="animate-fade-in card"><h2>Pharmacy Module</h2><p className="gradient-text">Connected to API Gateway -&gt; Pharmacy Service</p></div>} />
          <Route path="laboratory" element={<div className="animate-fade-in card"><h2>Laboratory Module</h2><p className="gradient-text">Connected to API Gateway -&gt; Laboratory Service</p></div>} />
          <Route path="billing" element={<div className="animate-fade-in card"><h2>Billing Module</h2><p className="gradient-text">Connected to API Gateway -&gt; Billing Service</p></div>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
