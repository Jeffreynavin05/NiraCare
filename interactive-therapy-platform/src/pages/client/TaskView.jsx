import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { dbRequest } from '../../lib/db';
import { ArrowLeft, CheckCircle, Star, Heart, ChevronDown, ChevronUp, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { processGameResult } from '../../lib/scoringEngine'; // Fixed import { fetchGoogleAudio } from '../../lib/googleTTS';
import TaskAttentionController from '../../components/TaskAttentionController';

// ... games imports ...
import MemoryGame from '../../components/activities/MemoryGame';
import SortingGame from '../../components/activities/SortingGame';
import ISpyGame from '../../components/activities/ISpyGame';
import SLPFindItem from '../../components/activities/slp/SLPFindItem';
import GuessThePiece from '../../components/activities/ot/src/games/GuessThePiece';
import ObstacleCourse from '../../components/activities/ot/src/games/ObstacleCourse';
import RoutineSequencing from '../../components/activities/ot/src/games/RoutineSequencing';
import ImageMatchGame from '../../components/activities/boomcards/ImageMatchGame';

// Calm Timer Component
const TaskTimer = ({ duration, onExpire }) => {
    const [timeLeft, setTimeLeft] = useState(duration);

    useEffect(() => {
        if (!duration) return;
        setTimeLeft(duration); // Reset on mount/change

        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    if (onExpire) onExpire();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [duration, onExpire]);

    // Visuals: Green -> Orange -> Gray (Completed, not Red)
    // Avoid Red to prevent anxiety.
    const progress = (timeLeft / duration) * 100;
    const color = progress > 50 ? '#4A7C59' : progress > 20 ? '#D9A034' : '#888';

    return (
        <div style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.5rem 1rem', background: '#f5f5f5', borderRadius: '20px',
            border: `2px solid ${color}`, transition: 'all 1s linear'
        }}>
            <Clock size={18} color={color} />
            <span style={{ fontWeight: 'bold', color: color, fontSize: '1rem', minWidth: '40px', textAlign: 'center' }}>
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
            </span>
        </div>
    );
};

export default function ClientTaskView() {
    const { id } = useParams();
    const [tasks, setTasks] = useState([]);
    const [client, setClient] = useState(null);
    const [successModal, setSuccessModal] = useState(null);
    const [timeUpModal, setTimeUpModal] = useState(false);

    // Accordion State: Track which task is currently open (only one at a time)
    const [expandedTaskId, setExpandedTaskId] = useState(null);

    const loadData = useCallback(async () => {
        const allClients = await dbRequest.getClients();
        setClient(allClients.find(c => c.id.toString() === id));

        const allTasks = await dbRequest.getTasks();
        // Filter tasks for this client
        setTasks(allTasks.filter(t => t.clientId.toString() === id));
    }, [id]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        loadData();
    }, [loadData]);

    // SCROLL LOCK EFFECT: Disable page scrolling when a task is open
    useEffect(() => {
        if (expandedTaskId) {
            document.body.style.overflow = 'hidden';

            // Optional: Scroll the expanded task into view
            setTimeout(() => {
                const el = document.getElementById(`task-${expandedTaskId}`);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [expandedTaskId]);

    const handleToggleTask = (taskId) => {
        if (expandedTaskId === taskId) {
            setExpandedTaskId(null); // Collapse if clicking the open one
            setTimeUpModal(false);
        } else {
            setExpandedTaskId(taskId); // Expand the new one (collapses others)
            setTimeUpModal(false);
        }
    };

    // ... (imports remain)

    const handleComplete = async (task, gameResult = {}) => {
        // 1. Light celebration - "Throw and Fall" Arc
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.8 },    // Throw from bottom
            startVelocity: 60,     // Shoot UP
            gravity: 1.5,          // Fall back down fast ("coming back")
            scalar: 0.5,           // "Make it smaller"
            colors: ['#4A7C59', '#3B8EA5', '#D9A034'],
            zIndex: 200            // On top
        });

        // 2. Process Score & Log (Centralized Engine)
        let score = 0;
        try {
            // Merge task context (from here) with game stats (from gameResult)
            // Merge task context (from here) with game stats (from gameResult)
            const fullResult = {
                completed: true,
                clientId: client.id.toString(),
                taskTitle: task.title,
                taskType: task.type,
                // Defaults if game didn't provide them yet
                attempts: 1,
                correctAttempts: 1,
                timeTaken: 0,
                promptsUsed: 0,
                timeLimit: task.timeLimit || null, // Pass the limit for Fluency Bonus
                ...gameResult // Overwrite with actual stats
            };

            // Explicitly calculate timing success inside result for scoring engine
            if (fullResult.timeLimit && fullResult.timeTaken <= fullResult.timeLimit) {
                fullResult.completedWithinTime = true;
            }

            score = await processGameResult(fullResult);
        } catch (err) {
            console.error("Scoring failed:", err);
        }

        // 3. Show Calm Modal (Updated with Score)
        setSuccessModal({
            message: `Task completed: ${task.title}`,
            subtext: `Earned ${score} Points! Great effort.`,
            icon: task.reinforcementType === 'star' ? <Star size={48} color="#D9A034" fill="#D9A034" /> : <Heart size={48} color="#C85C5C" fill="#C85C5C" />
        });

        // 4. Auto-collapse the task card to indicate progress/clearing workspace
        setExpandedTaskId(null); // This triggers existing useEffect to unlock scroll
    };

    if (!client) return <div className="container text-center"><p className="text-muted">Loading...</p></div>;

    const assignedBoards = client.assignedBoards || [];

    return (
        <div className="container" style={{ maxWidth: '800px' }}>
            {/* Time's Up Modal */}
            {timeUpModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0, 0, 0, 0.7)',
                    backdropFilter: 'blur(4px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 60
                }}>
                    <div className="card" style={{
                        textAlign: 'center', width: '100%', maxWidth: '400px',
                        border: '4px solid var(--color-saffron)', boxShadow: 'var(--shadow-lg)',
                        animation: 'popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                    }}>
                        <div style={{ marginBottom: '1rem' }}>
                            <Clock size={64} color="var(--color-saffron)" />
                        </div>
                        <h1 style={{ color: 'var(--color-saffron-dark)', fontSize: '2.5rem', marginBottom: '0.5rem', margin: 0 }}>
                            Time's Up!
                        </h1>
                        <p style={{ fontSize: '1.2rem', color: 'var(--color-text-primary)', marginBottom: '2rem' }}>
                            Good effort! You can keep playing if you want.
                        </p>
                        <button
                            className="btn btn-primary"
                            style={{ width: '100%', fontSize: '1.2rem', padding: '1rem' }}
                            onClick={() => setTimeUpModal(false)}
                        >
                            Keep Playing
                        </button>
                    </div>
                </div>
            )}

            {/* Success Modal - Calm and Structured */}
            {successModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(4px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 50
                }}>
                    <div className="card" style={{
                        textAlign: 'center', width: '100%', maxWidth: '400px',
                        border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-md)'
                    }}>
                        <div style={{ marginBottom: '1rem' }}>{successModal.icon}</div>
                        <h2 style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>Well Done</h2>
                        <p style={{ fontSize: '1.1rem', color: 'var(--color-text-primary)' }}>{successModal.message}</p>
                        <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>{successModal.subtext}</p>
                        <button
                            className="btn btn-primary"
                            style={{ width: '100%' }}
                            onClick={() => setSuccessModal(null)}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* Header - Centered */}
            <header className="flex flex-col items-center gap-sm" style={{ marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)', textAlign: 'center' }}>
                <div className="flex items-center gap-sm">
                    <Link to="/client" className="btn btn-secondary" style={{ padding: '0.5rem', borderRadius: '50%' }}>
                        <ArrowLeft size={20} />
                    </Link>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '0' }}>{client.name}'s Activities</h2>
                </div>
                <span className="text-muted" style={{ fontSize: '0.9rem' }}>{tasks.length} tasks assigned</span>
            </header>

            {/* AAC Communication Boards */}
            {assignedBoards.length > 0 && (
                <div style={{ marginBottom: '2rem' }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>
                        💬 Communication Boards
                    </h3>
                    <div className="flex flex-col gap-md">
                        {assignedBoards.map(boardId => (
                            <Link
                                key={boardId}
                                to={`/client/${id}/communication/${boardId}`}
                                className="card"
                                style={{
                                    textDecoration: 'none',
                                    backgroundColor: 'var(--color-primary-light)',
                                    border: '2px solid var(--color-primary)'
                                }}
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 style={{ margin: 0, color: 'var(--color-primary-dark)' }}>
                                            Communication Board
                                        </h4>
                                        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: '0.25rem 0 0 0' }}>
                                            Tap to communicate
                                        </p>
                                    </div>
                                    <span style={{ fontSize: '2rem' }}>💬</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            {/* Focus Mode Backdrop */}
            {expandedTaskId && (
                <div
                    onClick={() => setExpandedTaskId(null)}
                    style={{
                        position: 'fixed',
                        top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'rgba(247, 243, 232, 0.85)', // Sandalwood tint
                        backdropFilter: 'blur(12px)',
                        zIndex: 90,
                        animation: 'fadeIn 0.3s ease'
                    }}
                />
            )}

            {/* Task List */}
            <div className="flex flex-col gap-md">
                {tasks.map(task => {
                    const isExpanded = expandedTaskId === task.id;
                    return (
                        <div
                            key={task.id}
                            id={`task-${task.id}`}
                            className="card"
                            style={isExpanded ? {
                                position: 'fixed',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '90%',
                                maxWidth: '1000px',
                                maxHeight: '95vh',
                                zIndex: 100,
                                overflowY: 'auto',
                                // Strong Glow Shadow
                                boxShadow: '0 0 0 4px rgba(74, 111, 165, 0.1), 0 20px 60px rgba(74, 111, 165, 0.4)',
                                border: '2px solid var(--color-peacock-blue)',
                                borderRadius: '24px',
                                padding: '0',
                                display: 'flex',
                                flexDirection: 'column',
                                background: 'white' // Ensure non-transparent
                            } : {
                                padding: '0',
                                overflow: 'hidden',
                                border: '1px solid var(--color-border)',
                                transition: 'all 0.3s ease',
                                opacity: expandedTaskId ? 0.3 : 1
                            }}
                        >
                            {/* Task Header */}
                            <div
                                onClick={() => handleToggleTask(task.id)}
                                style={{
                                    padding: '1rem 1.5rem',
                                    background: isExpanded ? 'var(--color-primary-light)' : 'var(--color-bg-base)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                    userSelect: 'none',
                                    borderBottom: isExpanded ? '1px solid var(--color-border)' : 'none'
                                }}
                            >
                                <div className="flex items-center gap-sm">
                                    <h3 style={{ margin: 0, fontSize: isExpanded ? '1.5rem' : '1.1rem', color: isExpanded ? 'var(--color-peacock-blue)' : 'var(--color-text-primary)' }}>
                                        {task.title}
                                    </h3>
                                    {/* Badges ... (restored below) */}
                                    <span style={{
                                        fontSize: '0.75rem',
                                        padding: '2px 8px',
                                        borderRadius: '4px',
                                        background: 'white',
                                        border: '1px solid var(--color-border)',
                                        color: 'var(--color-text-secondary)'
                                    }}>
                                        {task.type}
                                    </span>
                                    {task.timeLimit && (
                                        <span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '4px', background: '#f0fdf4', color: '#166534', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <Clock size={12} /> {task.timeLimit}s
                                        </span>
                                    )}
                                </div>

                                {isExpanded ? <ChevronUp size={24} color="var(--color-peacock-blue)" /> : <ChevronDown size={20} color="var(--color-text-secondary)" />}
                            </div>

                            {/* Task Body */}
                            {isExpanded && (
                                <div style={{
                                    padding: '2rem',
                                    flex: 1,
                                    overflowY: 'auto',
                                    animation: 'fadeIn 0.4s ease-out'
                                }}>
                                    {/* Content */}
                                    {task.timeLimit && (
                                        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                                            <TaskTimer duration={task.timeLimit} onExpire={() => setTimeUpModal(true)} />
                                        </div>
                                    )}

                                    <p className="text-center" style={{ marginBottom: '2rem', fontSize: '1.25rem', color: 'var(--color-text-muted)' }}>
                                        {task.instruction || "Let's play!"}
                                    </p>

                                    <div style={{ minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                        <TaskAttentionController isTaskActive={true}>
                                            {task.type === 'memory' ? (
                                                <MemoryGame config={task.config} onComplete={(result) => handleComplete(task, result)} />
                                            ) : task.type === 'sorting' ? (
                                                <SortingGame config={task.config} onComplete={(result) => handleComplete(task, result)} />
                                            ) : task.type === 'ispy' ? (
                                                <ISpyGame config={task.config} onComplete={(result) => handleComplete(task, result)} />
                                            ) : task.type === 'slp-find' ? (
                                                <SLPFindItem config={task.config} onComplete={(result) => handleComplete(task, result)} />
                                            ) : task.type === 'ot' ? (
                                                <>
                                                    {task.otGame === 'guess-the-piece' && <GuessThePiece onComplete={(result) => handleComplete(task, result)} />}
                                                    {task.otGame === 'obstacle-course' && <ObstacleCourse onComplete={(result) => handleComplete(task, result)} />}
                                                    {task.otGame === 'routine-sequencing' && <RoutineSequencing onComplete={(result) => handleComplete(task, result)} />}
                                                    {task.otGame === 'routine-sequencing' && <RoutineSequencing onComplete={(result) => handleComplete(task, result)} />}
                                                </>
                                            ) : task.type === 'boom-cards' ? (
                                                <div style={{ background: 'var(--color-bg-base)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--color-border)', width: '100%' }}>
                                                    <ImageMatchGame items={task.config.items} onComplete={(result) => handleComplete(task, result)} />
                                                </div>
                                            ) : <p>Unknown task</p>}
                                        </TaskAttentionController>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}

                {tasks.length === 0 && (
                    <div className="text-center py-4">
                        <p className="text-muted">No scheduled activities.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
