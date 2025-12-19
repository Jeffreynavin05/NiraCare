import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { dbRequest } from '../../lib/db';
import { Plus, User, Search } from 'lucide-react';

export default function TherapistDashboard() {
    const [clients, setClients] = useState([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newClientName, setNewClientName] = useState('');

    const loadClients = useCallback(async () => {
        const data = await dbRequest.getClients();
        setClients(data);
    }, []);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        loadClients();
    }, [loadClients]);

    const handleAddClient = async (e) => {
        e.preventDefault();
        if (!newClientName.trim()) return;

        await dbRequest.addClient({
            name: newClientName,
            createdAt: new Date().toISOString(),
            goals: []
        });

        setNewClientName('');
        setShowAddForm(false);
        loadClients();
    };

    return (
        <div className="container">
            {/* Header Section - Centered */}
            <div className="flex flex-col items-center gap-sm" style={{ marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)', textAlign: 'center' }}>
                <div>
                    <h1>Therapist Dashboard</h1>
                    <p className="text-muted" style={{ margin: 0 }}>Manage patient profiles and treatment plans.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
                        <Plus size={18} style={{ marginRight: '8px' }} /> Add Patient
                    </button>
                    <Link to="/therapist/aac-boards" className="btn btn-secondary">
                        💬 AAC Boards
                    </Link>
                </div>
            </div>

            {/* Quick Add Form */}
            {showAddForm && (
                <div className="card" style={{ marginBottom: '2rem', maxWidth: '600px', backgroundColor: 'var(--color-primary-light)', border: '1px solid var(--color-primary)' }}>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--color-primary-dark)' }}>Register New Patient</h3>
                    <form onSubmit={handleAddClient} className="flex gap-sm" style={{ marginTop: '1rem' }}>
                        <input
                            type="text"
                            value={newClientName}
                            onChange={(e) => setNewClientName(e.target.value)}
                            placeholder="Patient Name"
                            className="input"
                            style={{ flex: 1 }}
                            autoFocus
                        />
                        <button type="submit" className="btn btn-primary">Create Profile</button>
                        <button type="button" className="btn btn-secondary" onClick={() => setShowAddForm(false)}>Cancel</button>
                    </form>
                </div>
            )}

            {/* Client Grid */}
            <div className="grid">
                {clients.length === 0 ? (
                    <div className="card text-center" style={{ gridColumn: '1 / -1', padding: '3rem' }}>
                        <p className="text-muted">No patients registered. Add a patient to begin.</p>
                    </div>
                ) : (
                    clients.map(client => (
                        <Link key={client.id} to={`client/${client.id}`} className="card" style={{ textDecoration: 'none', transition: 'box-shadow 0.2s' }}>
                            <div className="flex items-center gap-md">
                                <div style={{
                                    width: '48px', height: '48px',
                                    borderRadius: '50%',
                                    background: 'var(--color-bg-base)',
                                    color: 'var(--color-text-secondary)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}>
                                    <User size={24} />
                                </div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{client.name}</h3>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>ID: #{client.id}</span>
                                </div>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}
