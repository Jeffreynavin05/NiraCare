import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { dbRequest } from '../../lib/db';
import { ArrowLeft, CheckCircle, XCircle, HelpCircle } from 'lucide-react';

export default function GuardianLogView() {
    const { id } = useParams();
    const [tasks, setTasks] = useState([]);
    const [client, setClient] = useState(null);

    // Logging State
    const [selectedTask, setSelectedTask] = useState(null);
    const [logStep, setLogStep] = useState('antecedent'); // antecedent -> behavior -> consequence -> done
    const [logData, setLogData] = useState({});

    const loadData = useCallback(async () => {
        const allClients = await dbRequest.getClients();
        setClient(allClients.find(c => c.id.toString() === id));

        // Guardian sees ALL tasks to log against
        const allTasks = await dbRequest.getTasks();
        setTasks(allTasks.filter(t => t.clientId.toString() === id));
    }, [id]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        loadData();
    }, [loadData]);

    const startLogging = (task) => {
        setSelectedTask(task);
        setLogStep('antecedent');
        setLogData({
            taskId: task.id,
            clientId: id,
            taskTitle: task.title
        });
    };

    const handleAntecedent = (value) => {
        setLogData(prev => ({ ...prev, antecedent: value }));
        setLogStep('behavior');
    };

    const handleBehavior = (value) => {
        setLogData(prev => ({ ...prev, behavior: value }));
        setLogStep('consequence');
    };

    const handleConsequence = async (value) => {
        const finalLog = { ...logData, consequence: value };
        await dbRequest.addLog(finalLog);

        setLogStep('done');
        setTimeout(() => {
            setSelectedTask(null);
            setLogStep('antecedent');
        }, 2000);
    };

    if (!client) return <div>Loading...</div>;

    return (
        <div>
            <Link to="/guardian" className="flex items-center gap-sm" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', marginBottom: '1rem' }}>
                <ArrowLeft size={16} /> Back to Selection
            </Link>

            <h1 style={{ color: 'var(--color-indigo)', marginBottom: '1.5rem' }}>Logging for {client.name}</h1>

            {selectedTask ? (
                <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>{selectedTask.title}</h2>

                    {/* Step 1: Antecedent */}
                    {logStep === 'antecedent' && (
                        <div>
                            <h3 className="text-center" style={{ marginBottom: '1rem' }}>What happened just before?</h3>
                            <div className="flex flex-col gap-sm">
                                <button className="btn btn-secondary" onClick={() => handleAntecedent('Child Initiated')}>Child Initiated Independently</button>
                                <button className="btn btn-secondary" onClick={() => handleAntecedent('Visual Prompt')}>Visual Prompt Shown</button>
                                <button className="btn btn-secondary" onClick={() => handleAntecedent('Verbal Prompt')}>Verbal Prompt Given</button>
                                <button className="btn btn-secondary" onClick={() => handleAntecedent('Resistance')}>Resistance Observed</button>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Behavior */}
                    {logStep === 'behavior' && (
                        <div>
                            <h3 className="text-center" style={{ marginBottom: '1rem' }}>What did the child do?</h3>
                            <div className="flex flex-col gap-sm">
                                <button className="btn btn-success" style={{ backgroundColor: 'var(--color-success)', color: 'white' }} onClick={() => handleBehavior('Completed')}>Completed</button>
                                <button className="btn btn-warning" style={{ backgroundColor: 'var(--color-warning)', color: 'black' }} onClick={() => handleBehavior('Partially Completed')}>Partially Completed</button>
                                <button className="btn btn-danger" style={{ backgroundColor: 'var(--color-danger)', color: 'white' }} onClick={() => handleBehavior('Refused')}>Refused</button>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Consequence */}
                    {logStep === 'consequence' && (
                        <div>
                            <h3 className="text-center" style={{ marginBottom: '1rem' }}>Consequence / Outcome</h3>
                            <div className="flex flex-col gap-sm">
                                <button className="btn btn-secondary" onClick={() => handleConsequence('Praise Given')}>Praise Given</button>
                                <button className="btn btn-secondary" onClick={() => handleConsequence('Star Awarded')}>Star Awarded</button>
                                <button className="btn btn-secondary" onClick={() => handleConsequence('Correction Given')}>Correction Given</button>
                                <button className="btn btn-secondary" onClick={() => handleConsequence('No Response')}>No Response</button>
                            </div>
                        </div>
                    )}

                    {/* Step 4: Done */}
                    {logStep === 'done' && (
                        <div className="text-center" style={{ padding: '2rem' }}>
                            <CheckCircle size={64} color="var(--color-success)" style={{ margin: '0 auto 1rem' }} />
                            <h3>Log Saved!</h3>
                        </div>
                    )}

                </div>
            ) : (
                <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                    {tasks.map(task => (
                        <div key={task.id} className="card flex justify-between items-center">
                            <div>
                                <h3 style={{ fontSize: '1.1rem' }}>{task.title}</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>{task.instruction}</p>
                            </div>
                            <button className="btn btn-primary" onClick={() => startLogging(task)}>
                                Log Data
                            </button>
                        </div>
                    ))}
                    {tasks.length === 0 && <p>No tasks to log.</p>}
                </div>
            )}
        </div>
    );
}
