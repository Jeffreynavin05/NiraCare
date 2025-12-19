import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

function ChildDashboard() {
    return (
        <>
            <Header />
            <div className="container child-container">
                {/* Greeting Section */}
                <section className="child-greeting">
                    <h1 className="greeting-text">Hello!</h1>
                    <p className="greeting-subtext">Let's learn and play today</p>
                </section>

                {/* Progress Indicators */}
                <section className="child-progress-grid">
                    <div className="progress-card streak-card">
                        <h2 className="progress-title">Your Streak</h2>
                        <div className="progress-value">
                            <span className="icon">🔥</span> 5 Days
                        </div>
                    </div>
                    <div className="progress-card rewards-card">
                        <h2 className="progress-title">Your Stars</h2>
                        <div className="progress-value">
                            <span className="icon">⭐</span> 12
                        </div>
                    </div>
                </section>

                {/* Assigned Tasks Preview */}
                <section className="child-tasks-section">
                    <h2 className="section-title-child">Your Tasks</h2>
                    <div className="child-task-grid">
                        <Link to="/child/task/1" className="child-task-card">
                            <div className="task-icon">🎨</div>
                            <span className="task-name">Match Colors</span>
                        </Link>
                        <Link to="/child/task/2" className="child-task-card">
                            <div className="task-icon">🐶</div>
                            <span className="task-name">Find Animals</span>
                        </Link>
                    </div>
                </section>

                {/* My Tasks Link */}
                <Link to="/child/tasks" className="my-tasks-box">
                    <div className="my-tasks-content">
                        <h2 className="my-tasks-title">My Tasks</h2>
                        <p className="my-tasks-subtitle">Tap to see your activities</p>
                    </div>
                    <div className="my-tasks-arrow">➔</div>
                </Link>
            </div>
        </>
    );
}

export default ChildDashboard;
