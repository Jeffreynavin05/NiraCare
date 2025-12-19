import React, { useState } from 'react';
import Header from '../components/Header';

const MOCK_PATIENTS = [
    { id: 'p1', name: 'Aarav Sharma', age: 7, lastSession: '18 Dec' },
    { id: 'p2', name: 'Diya Patel', age: 6, lastSession: '17 Dec' },
    { id: 'p3', name: 'Vihaan Gupta', age: 8, lastSession: '15 Dec' },
];

const MOCK_LOGS = [
    { id: 1, time: '10:30 AM', task: 'Sorting Shapes', antecedent: 'Given blue triangle', behavior: 'Hesitated then placed correctly', score: 'Independent' },
    { id: 2, time: '10:45 AM', task: 'Sorting Shapes', antecedent: ' asked to pick red circle', behavior: 'Looked at therapist', score: 'Verbal Prompt' },
    { id: 3, time: '11:00 AM', task: 'Matching Cards', antecedent: 'Shown "Apple" card', behavior: 'Matched with Apple object', score: 'Independent' },
];

const MOCK_TASKS = [
    { id: 't1', name: 'Color Sorting (Red/Blue)', status: 'Active' },
    { id: 't2', name: 'Shape Matching (Circle/Square)', status: 'Pending' },
    { id: 't3', name: 'Emotion Recognition - Happy/Sad', status: 'Active' },
];

function TherapistDashboard() {
    const [selectedPatientId, setSelectedPatientId] = useState(null);

    const activePatient = MOCK_PATIENTS.find(p => p.id === selectedPatientId);

    return (
        <>
            <Header />
            <div className="container dashboard-container">
                {/* Overview Section */}
                <section className="dashboard-overview">
                    <h1 className="dashboard-title">Therapist Dashboard</h1>
                    <p className="dashboard-punchline">Supporting progress, one step at a time.</p>
                </section>

                {/* Primary Action Buttons */}
                <section className="dashboard-actions">
                    <button className="action-btn">Add Patient</button>
                    <button className="action-btn">Add AAC Board</button>
                </section>

                {/* Patient Modules */}
                <section className="patients-section">
                    <h2 className="section-title">Patients</h2>
                    <div className="patient-grid">
                        {MOCK_PATIENTS.map(patient => (
                            <div
                                key={patient.id}
                                className={`patient-card ${selectedPatientId === patient.id ? 'active' : ''}`}
                                onClick={() => setSelectedPatientId(patient.id === selectedPatientId ? null : patient.id)}
                            >
                                <div className="patient-avatar">{patient.name.charAt(0)}</div>
                                <div className="patient-info">
                                    <h3 className="patient-name">{patient.name}</h3>
                                    <span className="patient-meta">Age: {patient.age} • Last: {patient.lastSession}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Patient Detail Section */}
                {activePatient && (
                    <section className="patient-detail-panel">
                        <h2 className="detail-title">Details for {activePatient.name}</h2>

                        {/* Patient Action Buttons */}
                        <div className="patient-actions">
                            <button className="sub-action-btn">Assign Tasks</button>
                            <button className="sub-action-btn">Assign AAC Board</button>
                        </div>

                        {/* Assigned Tasks List */}
                        <div className="assigned-tasks">
                            <h3 className="sub-title">Assigned Tasks</h3>
                            <ul className="task-list">
                                {MOCK_TASKS.map(task => (
                                    <li key={task.id} className="task-item">
                                        <span className="task-name">{task.name}</span>
                                        <span className="task-status">{task.status}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Behavioural Logs Table */}
                        <div className="behavioral-logs">
                            <h3 className="sub-title">Behavioural Logs</h3>
                            <div className="table-responsive">
                                <table className="log-table">
                                    <thead>
                                        <tr>
                                            <th>Time</th>
                                            <th>Task</th>
                                            <th>Antecedent</th>
                                            <th>Behaviour</th>
                                            <th>Score</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {MOCK_LOGS.map(log => (
                                            <tr key={log.id}>
                                                <td>{log.time}</td>
                                                <td>{log.task}</td>
                                                <td>{log.antecedent}</td>
                                                <td>{log.behavior}</td>
                                                <td>{log.score}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </>
    );
}

export default TherapistDashboard;
