import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

const MOCK_ACTIVITIES = [
    { id: 1, date: 'Dec 18, 10:30 AM', task: 'Sorting Shapes', status: 'Completed' },
    { id: 2, date: 'Dec 17, 04:15 PM', task: 'Listening to Music', status: 'Completed' },
    { id: 3, date: 'Dec 16, 11:00 AM', task: 'Identifying Colors', status: 'Observed' },
];

const MOCK_REPORTS = [
    { id: 'nov', title: 'November Progress', date: 'Dec 01, 2025' },
    { id: 'oct', title: 'October Overview', date: 'Nov 01, 2025' },
];

function GuardianDashboard() {
    const [showLogForm, setShowLogForm] = useState(false);
    const [notes, setNotes] = useState('');
    const [mood, setMood] = useState('');

    const handleSaveLog = () => {
        // Mock save logic
        setShowLogForm(false);
        setNotes('');
        setMood('');
        alert('Observation saved gently.');
    };

    return (
        <>
            <Header />
            <div className="container guardian-container">

                {/* Child Overview */}
                <section className="guardian-overview">
                    <h1 className="guardian-child-name">Aarav</h1>
                    <p className="guardian-subtext">Tracking progress gently over time</p>
                </section>

                {/* Activity History */}
                <section className="guardian-section">
                    <h2 className="section-title">Activity History</h2>
                    <div className="history-list">
                        <div className="history-header">
                            <span>Date</span>
                            <span>Activity</span>
                            <span>Status</span>
                        </div>
                        {MOCK_ACTIVITIES.map(activity => (
                            <div key={activity.id} className="history-item">
                                <span className="history-date">{activity.date}</span>
                                <span className="history-task">{activity.task}</span>
                                <span className="history-status">{activity.status}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Log Data Action */}
                <section className="guardian-section">
                    <div className="log-action-area">
                        {!showLogForm ? (
                            <button className="log-btn" onClick={() => setShowLogForm(true)}>
                                ✎ Log Data
                            </button>
                        ) : (
                            <div className="log-form-card">
                                <h3 className="form-title">Make a Note</h3>

                                <div className="form-group">
                                    <label>Date / Time</label>
                                    <input type="text" value={new Date().toLocaleString()} disabled className="form-input disabled" />
                                </div>

                                <div className="form-group">
                                    <label>Notes</label>
                                    <textarea
                                        className="form-textarea"
                                        placeholder="How is Aarav feeling today? Any observations?"
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Mood</label>
                                    <select className="form-select" value={mood} onChange={(e) => setMood(e.target.value)}>
                                        <option value="">Select mood...</option>
                                        <option value="Happy">Happy</option>
                                        <option value="Calm">Calm</option>
                                        <option value="Restless">Restless</option>
                                        <option value="Tired">Tired</option>
                                    </select>
                                </div>

                                <div className="form-actions">
                                    <button className="cancel-btn" onClick={() => setShowLogForm(false)}>Cancel</button>
                                    <button className="save-btn" onClick={handleSaveLog}>Save Note</button>
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                {/* Reports Section */}
                <section className="guardian-section">
                    <h2 className="section-title">Reports</h2>
                    <div className="reports-list">
                        {MOCK_REPORTS.map(report => (
                            <Link key={report.id} to={`/guardian/report/${report.id}`} className="report-item">
                                <div className="report-icon">📄</div>
                                <div className="report-info">
                                    <span className="report-title">{report.title}</span>
                                    <span className="report-date">Generated: {report.date}</span>
                                </div>
                                <div className="report-arrow">➔</div>
                            </Link>
                        ))}
                    </div>
                </section>

            </div>
        </>
    );
}

export default GuardianDashboard;
