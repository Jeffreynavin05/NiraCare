import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

const MOCK_TASKS = [
    { id: 1, name: 'Match Colors', icon: '🎨' },
    { id: 2, name: 'Find Animals', icon: '🐶' },
    { id: 3, name: 'Sort Shapes', icon: '🔺' },
    { id: 4, name: 'Happy or Sad?', icon: '😊' },
];

function ChildTaskList() {
    return (
        <>
            <Header />
            <div className="container child-container">
                <div className="page-header-child">
                    <Link to="/child" className="back-link">← Back</Link>
                    <h1 className="page-title-child">All Activities</h1>
                </div>

                <div className="child-task-grid-large">
                    {MOCK_TASKS.map(task => (
                        <Link key={task.id} to={`/child/task/${task.id}`} className="child-task-card large">
                            <div className="task-icon large">{task.icon}</div>
                            <span className="task-name large">{task.name}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}

export default ChildTaskList;
