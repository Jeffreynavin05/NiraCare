import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import TherapistDashboard from './pages/TherapistDashboard';
import ChildDashboard from './pages/ChildDashboard';
import ChildTaskList from './pages/ChildTaskList';
import ChildTaskPlay from './pages/ChildTaskPlay';
import GuardianDashboard from './pages/GuardianDashboard';
import ReportView from './pages/ReportView';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/therapist" element={<TherapistDashboard />} />
        <Route path="/child" element={<ChildDashboard />} />
        <Route path="/child/tasks" element={<ChildTaskList />} />
        <Route path="/child/task/:taskId" element={<ChildTaskPlay />} />
        <Route path="/guardian" element={<GuardianDashboard />} />
        <Route path="/guardian/report/:reportId" element={<ReportView />} />
      </Routes>
    </Router>
  );
}

export default App;
