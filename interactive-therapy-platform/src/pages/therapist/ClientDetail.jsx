import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { dbRequest } from '../../lib/db';
import { boomCardsData } from '../../data/boomCards'; // Import Data
import { ArrowLeft, Plus, Calendar, Star } from 'lucide-react';

export default function ClientDetail() {
    const { id } = useParams();
    const [client, setClient] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [showTaskForm, setShowTaskForm] = useState(false);

    // New Task State
    const [taskTitle, setTaskTitle] = useState('');
    const [taskInstruction, setTaskInstruction] = useState('');
    const [reinforcement, setReinforcement] = useState('star'); // star, praise
    const [taskType, setTaskType] = useState('instruction'); // instruction, memory, sorting
    const [otGame, setOtGame] = useState('guess-the-piece'); // Default OT game
    const [boomSelection, setBoomSelection] = useState([]); // Store selected IDs
    const [timerMinutes, setTimerMinutes] = useState('');
    const [timerSeconds, setTimerSeconds] = useState('');

    // I Spy Database
    const ISPY_ITEMS = [
        { icon: '🍎', color: 'red', category: 'fruit', name: 'apple', clue: "I spy a red fruit that keeps the doctor away." },
        { icon: '🍌', color: 'yellow', category: 'fruit', name: 'banana', clue: "I spy a yellow fruit that monkeys love to eat." },
        { icon: '🍇', color: 'purple', category: 'fruit', name: 'grapes', clue: "I spy purple fruit that grows in bunches." },
        { icon: '🍊', color: 'orange', category: 'fruit', name: 'orange', clue: "I spy a round orange fruit." },
        { icon: '🚗', color: 'red', category: 'vehicle', name: 'car', clue: "I spy a small red vehicle with 4 wheels." },
        { icon: '🚌', color: 'yellow', category: 'vehicle', name: 'bus', clue: "I spy a big yellow vehicle that takes many people." },
        { icon: '✈️', color: 'white', category: 'vehicle', name: 'plane', clue: "I spy a white vehicle that flies in the sky." },
        { icon: '🚒', color: 'red', category: 'vehicle', name: 'firetruck', clue: "I spy a red vehicle with a ladder that puts out fires." },
        { icon: '🐶', color: 'brown', category: 'animal', name: 'dog', clue: "I spy a brown animal that barks and wags its tail." },
        { icon: '🐸', color: 'green', category: 'animal', name: 'frog', clue: "I spy a green animal that hops and lives near water." },
        { icon: '🐱', color: 'white', category: 'animal', name: 'cat', clue: "I spy a white animal that meows and purrs." },
        { icon: '🐘', color: 'gray', category: 'animal', name: 'elephant', clue: "I spy a huge gray animal with a long trunk and big ears." }
    ];

    // Reports State
    const [logs, setLogs] = useState([]);

    // I Spy Form State
    const [ispyAttribute, setIspyAttribute] = useState('color');
    const [ispyValue, setIspyValue] = useState('red');

    // AAC Board Assignment
    const [aacBoards, setAACBoards] = useState([]);
    const [showAACAssignment, setShowAACAssignment] = useState(false);


    const loadData = useCallback(async () => {
        console.log("Loading data for Client ID:", id);
        try {
            const clients = await dbRequest.getClients();
            console.log("All Clients:", clients);

            const c = clients.find(c => c.id.toString() === id);
            console.log("Found Client:", c);
            setClient(c);

            if (!c) {
                console.error("Client not found for ID:", id);
                return;
            }

            const allTasks = await dbRequest.getTasks();
            const cTasks = allTasks.filter(t => t.clientId.toString() === id);
            setTasks(cTasks);

            const allLogs = await dbRequest.getLogs();
            const cLogs = allLogs.filter(l => l.clientId.toString() === id).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
            setLogs(cLogs);

            // Load AAC Boards
            const boards = await dbRequest.getAACBoards();
            setAACBoards(boards);
        } catch (err) {
            console.error("Error loading data:", err);
        }
    }, [id]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        loadData();
    }, [loadData]);

    const handleAddTask = async (e) => {
        e.preventDefault();
        if (!taskTitle) return;

        // Calculate Total Seconds
        let calculatedTimeLimit = null;
        if (timerMinutes || timerSeconds) {
            const mins = parseInt(timerMinutes || '0', 10);
            const secs = parseInt(timerSeconds || '0', 10);
            calculatedTimeLimit = (mins * 60) + secs;
        }

        // Logic to prepare task data based on type
        let finalConfig = null;
        let finalInstruction = taskInstruction;

        if (taskType === 'memory') {
            finalConfig = { pairs: 4 };
        } else if (taskType === 'sorting') {
            finalConfig = {};
        } else if (taskType === 'ispy') {
            // FULLY RANDOMIZED - Like Memory Game
            // 1. Pick ONE random target from the entire pool
            const target = ISPY_ITEMS[Math.floor(Math.random() * ISPY_ITEMS.length)];

            // 2. Pick 3 random distractors (ensure they're different from target)
            const otherItems = ISPY_ITEMS.filter(item => item.name !== target.name);
            const distractors = otherItems.sort(() => 0.5 - Math.random()).slice(0, 3);

            // 3. Shuffle Grid
            const grid = [target, ...distractors].sort(() => 0.5 - Math.random());

            // 4. Config
            finalConfig = {
                rule: { attribute: 'name', value: target.name },
                items: grid,
                clue: target.clue
            };

            // 5. AUTO-SET INSTRUCTION to the generated clue
            finalInstruction = target.clue;
        } else if (taskType === 'slp-find') {
            // SLP Find-the-Item with sample vocabulary
            const SLP_SAMPLE_ITEMS = [
                { id: 1, label: 'Apple', labelNative: 'ஆப்பிள்', image: null },
                { id: 2, label: 'Ball', labelNative: 'பந்து', image: null },
                { id: 3, label: 'Cat', labelNative: 'பூனை', image: null },
                { id: 4, label: 'Dog', labelNative: 'நாய்', image: null },
                { id: 5, label: 'Book', labelNative: 'புத்தகம்', image: null },
                { id: 6, label: 'Car', labelNative: 'கார்', image: null }
            ];

            finalConfig = {
                items: SLP_SAMPLE_ITEMS
            };
            finalInstruction = "Listen carefully and find the item.";
        } else if (taskType === 'boom-cards') {
            // Filter the full dataset by selected IDs
            if (boomSelection.length === 0) {
                alert("Please select at least one Boom Card.");
                return;
            }
            const selectedItems = boomCardsData.filter(item => boomSelection.includes(item.id));
            finalConfig = { items: selectedItems };
            if (!finalInstruction) finalInstruction = "Match the images!";
        }

        try {
            await dbRequest.addTask({
                clientId: id.toString(), // Ensure stored as string matching ID type from URL
                title: taskTitle,
                instruction: finalInstruction, // Use the auto-generated clue
                type: taskType,
                otGame: taskType === 'ot' ? otGame : null, // Store OT Game selection
                reinforcementType: reinforcement,
                timeLimit: calculatedTimeLimit,
                createdAt: new Date().toISOString(),
                active: true,
                config: finalConfig
            });

            setTaskTitle('');
            setTaskInstruction('');
            setTaskTitle('');
            setTaskInstruction('');
            setReinforcement('star');
            setTaskType('instruction'); // Reset
            setBoomSelection([]); // Reset
            setTimerMinutes(''); // Reset
            setTimerSeconds(''); // Reset
            setShowTaskForm(false);

            await loadData(); // Wait for data reload
            alert('Task assigned successfully!');
        } catch (error) {
            console.error("Failed to add task:", error);
            alert('Error adding task. See console for details.');
        }
    };

    const handleAssignBoard = async (boardId) => {
        try {
            const assignedBoards = client.assignedBoards || [];
            const isAssigned = assignedBoards.includes(boardId);

            const updatedBoards = isAssigned
                ? assignedBoards.filter(id => id !== boardId)
                : [...assignedBoards, boardId];

            await dbRequest.updateClient({
                ...client,
                assignedBoards: updatedBoards
            });

            await loadData();
            alert(isAssigned ? 'Board unassigned' : 'Board assigned successfully!');
        } catch (error) {
            console.error('Failed to assign board:', error);
            alert('Error assigning board');
        }
    };

    if (!client) {
        return (
            <div className="container" style={{ padding: '2rem' }}>
                <p>Loading client details...</p>
                <p style={{ fontSize: '0.8rem', color: '#666' }}>ID: {id}</p>
                <Link to="/therapist">Back to Dashboard</Link>
            </div>
        );
    }

    return (
        <div>
            <Link to="/therapist" className="flex items-center gap-sm" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', marginBottom: '1rem' }}>
                <ArrowLeft size={16} /> Back to Dashboard
            </Link>

            <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
                <h1 style={{ color: 'var(--color-indigo)' }}>{client.name}</h1>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-secondary" onClick={() => setShowAACAssignment(!showAACAssignment)}>
                        💬 Assign AAC Board
                    </button>
                    <button className="btn btn-primary" onClick={() => setShowTaskForm(!showTaskForm)}>
                        <Plus size={18} style={{ marginRight: '5px' }} /> Assign Task
                    </button>
                </div>
            </div>

            {/* AAC Board Assignment */}
            {showAACAssignment && (
                <div className="card" style={{ marginBottom: '2rem', background: '#f9f9f9' }}>
                    <h3>Assign Communication Boards</h3>
                    <div className="flex flex-col gap-md" style={{ marginTop: '1rem' }}>
                        {aacBoards.length === 0 ? (
                            <p className="text-muted">No AAC boards created yet. <Link to="/therapist/aac-boards">Create one</Link></p>
                        ) : (
                            aacBoards.map(board => {
                                const isAssigned = client.assignedBoards?.includes(board.id);
                                return (
                                    <div key={board.id} style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '0.75rem',
                                        border: '1px solid var(--color-border)',
                                        borderRadius: '8px',
                                        backgroundColor: isAssigned ? 'var(--color-primary-light)' : 'white'
                                    }}>
                                        <div>
                                            <strong>{board.name}</strong>
                                            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: '0.25rem 0 0 0' }}>
                                                {board.category} • {board.gridSize}
                                            </p>
                                        </div>
                                        <button
                                            className={isAssigned ? "btn btn-secondary" : "btn btn-primary"}
                                            onClick={() => handleAssignBoard(board.id)}
                                        >
                                            {isAssigned ? 'Unassign' : 'Assign'}
                                        </button>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            )}

            {showTaskForm && (
                <div className="card" style={{ marginBottom: '2rem', background: '#f9f9f9' }}>
                    <h3>New Task</h3>
                    <form onSubmit={handleAddTask} className="flex flex-col gap-md" style={{ marginTop: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>Task Title (e.g., "Brush Teeth")</label>
                            <input
                                className="input"
                                value={taskTitle}
                                onChange={e => setTaskTitle(e.target.value)}
                                style={{ width: '100%', padding: '0.5rem' }}
                                required
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>Instruction Text</label>
                            <input
                                className="input"
                                value={taskInstruction}
                                onChange={e => setTaskInstruction(e.target.value)}
                                style={{ width: '100%', padding: '0.5rem' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>Task Type</label>
                            <select
                                value={taskType}
                                onChange={e => setTaskType(e.target.value)}
                                style={{ width: '100%', padding: '0.5rem' }}
                            >
                                <option value="instruction">Simple Instruction</option>
                                <option value="memory">🧠 Memory Game (Focus)</option>
                                <option value="sorting">🧺 Sorting Game (Categorization)</option>
                                <option value="ispy">👁️ I Spy (Visual Attention)</option>
                                <option value="slp-find">🗣️ SLP: Find the Item (Speech)</option>
                                <option value="ot">🧩 OT Activity (Sensory/Motor)</option>
                                <option value="boom-cards">💥 Boom Cards (Language)</option>
                            </select>
                        </div>

                        {/* OT Game Selector */}
                        {taskType === 'ot' && (
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>Select OT Game</label>
                                <select
                                    value={otGame}
                                    onChange={e => setOtGame(e.target.value)}
                                    style={{ width: '100%', padding: '0.5rem' }}
                                >
                                    <option value="guess-the-piece">Guess the Piece (Cognitive)</option>
                                    <option value="obstacle-course">Obstacle Course (Motor)</option>
                                    <option value="routine-sequencing">Routine Sequencing (Daily Living)</option>
                                </select>
                            </div>
                        )}

                        {/* Boom Card Selector */}
                        {taskType === 'boom-cards' && (
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                    Select Cards ({boomSelection.length} selected)
                                </label>
                                <div style={{
                                    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', gap: '8px',
                                    maxHeight: '200px', overflowY: 'auto', border: '1px solid #eee', padding: '8px', borderRadius: '8px'
                                }}>
                                    {boomCardsData.map(card => {
                                        const isSelected = boomSelection.includes(card.id);
                                        return (
                                            <div
                                                key={card.id}
                                                onClick={() => {
                                                    if (isSelected) setBoomSelection(prev => prev.filter(id => id !== card.id));
                                                    else setBoomSelection(prev => [...prev, card.id]);
                                                }}
                                                style={{
                                                    cursor: 'pointer', border: isSelected ? '2px solid var(--color-peacock-blue)' : '1px solid #eee',
                                                    borderRadius: '8px', padding: '4px', background: isSelected ? '#f0f9ff' : 'white', textAlign: 'center'
                                                }}
                                            >
                                                <img src={card.image} alt={card.id} style={{ width: '100%', height: '50px', objectFit: 'contain' }} />
                                                <div style={{ fontSize: '0.7rem', fontWeight: 'bold' }}>{card.word.en}</div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>Reinforcement Type</label>
                            <select
                                value={reinforcement}
                                onChange={e => setReinforcement(e.target.value)}
                                style={{ width: '100%', padding: '0.5rem' }}
                            >
                                <option value="star">Star</option>
                                <option value="praise">Praise Message</option>
                            </select>
                        </div>

                        {/* Optional Timer */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                                Time Limit (Optional)
                            </label>
                            <div className="flex items-center gap-sm">
                                <div className="flex flex-col">
                                    <input
                                        type="number"
                                        placeholder="Min"
                                        value={timerMinutes}
                                        onChange={(e) => setTimerMinutes(e.target.value)}
                                        className="input"
                                        min="0"
                                        style={{ width: '80px', padding: '0.5rem' }}
                                    />
                                    <span style={{ fontSize: '0.75rem', color: '#666' }}>Minutes</span>
                                </div>
                                <span style={{ fontWeight: 'bold', marginTop: '-1.2rem', fontSize: '1.2rem' }}>:</span>
                                <div className="flex flex-col">
                                    <input
                                        type="number"
                                        placeholder="Sec"
                                        value={timerSeconds}
                                        onChange={(e) => setTimerSeconds(e.target.value)}
                                        className="input"
                                        min="0"
                                        max="59"
                                        style={{ width: '80px', padding: '0.5rem' }}
                                    />
                                    <span style={{ fontSize: '0.75rem', color: '#666' }}>Seconds</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end gap-sm">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => setShowTaskForm(false)}
                            >
                                Cancel
                            </button>
                            <button type="submit" className="btn btn-primary">
                                Assign Activity
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div>
                <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '2px solid var(--color-border)', paddingBottom: '0.5rem' }}>Assigned Tasks</h2>
                <div className="flex flex-col gap-md">
                    {tasks.length === 0 ? <p>No tasks assigned yet.</p> : tasks.map(task => (
                        <div key={task.id} className="card flex justify-between items-center">
                            <div>
                                <h3 style={{ margin: 0 }}>{task.title}</h3>
                                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{task.instruction}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <span className="flex items-center gap-xs" style={{ fontSize: '0.8rem', color: 'var(--color-saffron-dark)' }}>
                                    <Star size={14} /> {task.reinforcementType}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ marginTop: '3rem' }}>
                <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '2px solid var(--color-border)', paddingBottom: '0.5rem' }}>Behavior Logs (ABC Data)</h2>
                {logs.length === 0 ? <p>No logs recorded yet.</p> : (
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                        <thead>
                            <tr style={{ background: 'var(--color-bg-subtle)', textAlign: 'left' }}>
                                <th style={{ padding: '0.5rem' }}>Date/Time</th>
                                <th style={{ padding: '0.5rem' }}>Task</th>
                                <th style={{ padding: '0.5rem' }}>Antecedent</th>
                                <th style={{ padding: '0.5rem' }}>Behavior</th>
                                <th style={{ padding: '0.5rem' }}>Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map(log => (
                                <tr key={log.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                    <td style={{ padding: '0.5rem' }}>{new Date(log.timestamp).toLocaleString()}</td>
                                    <td style={{ padding: '0.5rem' }}>{log.taskTitle}</td>
                                    <td style={{ padding: '0.5rem' }}>{log.antecedent}</td>
                                    <td style={{ padding: '0.5rem' }}>
                                        <span style={{
                                            padding: '2px 6px',
                                            borderRadius: '4px',
                                            background: log.behavior === 'Completed' ? '#dcfce7' : log.behavior === 'Refused' ? '#fee2e2' : '#fef9c3',
                                            color: log.behavior === 'Completed' ? '#166534' : log.behavior === 'Refused' ? '#991b1b' : '#854d0e'
                                        }}>
                                            {log.behavior}
                                        </span>
                                    </td>
                                    <td style={{ padding: '0.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                                        {/* Show numeric score if available, else consequence text */}
                                        {log.details?.score !== undefined
                                            ? `${log.details.score} Points`
                                            : log.consequence}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
