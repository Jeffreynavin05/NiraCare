import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dbRequest } from '../../lib/db';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function AACBoardManager() {
    const [boards, setBoards] = useState([]);
    const [showCreateForm, setShowCreateForm] = useState(false);

    useEffect(() => {
        loadBoards();
    }, []);

    const loadBoards = async () => {
        const allBoards = await dbRequest.getAACBoards();
        setBoards(allBoards);
    };

    const handleDelete = async (id) => {
        if (confirm('Delete this AAC board?')) {
            await dbRequest.deleteAACBoard(id);
            loadBoards();
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
                <h1 style={{ color: 'var(--color-indigo)' }}>AAC Boards</h1>
                <button
                    className="btn btn-primary"
                    onClick={() => setShowCreateForm(!showCreateForm)}
                >
                    <Plus size={18} style={{ marginRight: '5px' }} /> Create AAC Board
                </button>
            </div>

            {showCreateForm && (
                <div className="card" style={{ marginBottom: '2rem', background: '#f9f9f9' }}>
                    <h3>Create New Board</h3>
                    <Link
                        to="/therapist/aac-board/new"
                        className="btn btn-secondary"
                        style={{ marginTop: '1rem', display: 'inline-block' }}
                    >
                        Open Board Editor
                    </Link>
                </div>
            )}

            <div className="flex flex-col gap-md">
                {boards.length === 0 ? (
                    <p>No AAC boards created yet.</p>
                ) : (
                    boards.map(board => (
                        <div key={board.id} className="card flex justify-between items-center">
                            <div>
                                <h3 style={{ margin: 0 }}>{board.name}</h3>
                                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                                    {board.category} • {board.gridSize} grid • {board.cards?.length || 0} cards
                                </p>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <Link
                                    to={`/therapist/aac-board/${board.id}`}
                                    className="btn btn-secondary"
                                >
                                    <Edit2 size={16} /> Edit
                                </Link>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => handleDelete(board.id)}
                                    style={{ color: '#c85c5c' }}
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
