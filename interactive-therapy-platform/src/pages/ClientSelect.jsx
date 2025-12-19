import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { dbRequest } from '../lib/db';
import { User } from 'lucide-react';

export default function ClientSelect() {
    const [clients, setClients] = useState([]);
    const location = useLocation();

    // Determine if we are in Client mode or Guardian mode based on URL
    const isGuardian = location.pathname.includes('guardian');
    const basePath = isGuardian ? '/guardian' : '/client';

    const loadClients = async () => {
        const data = await dbRequest.getClients();
        setClients(data);
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        loadClients();
    }, []);

    return (
        <div className="flex flex-col items-center">
            <h1 style={{ color: 'var(--color-indigo)', marginBottom: '2rem' }}>
                {isGuardian ? "Select Child to Log" : "Who is playing?"}
            </h1>

            <div className="grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
                {clients.length === 0 ? (
                    <div className="text-center">
                        <p>No profiles found.</p>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Please ask your Therapist to create a profile.</p>
                    </div>
                ) : (
                    clients.map(client => (
                        <Link key={client.id} to={`${basePath}/${client.id}`} className="card flex flex-col items-center gap-md" style={{ textDecoration: 'none', width: '180px', transition: 'transform 0.2s', cursor: 'pointer' }}>
                            <div style={{ padding: '1.5rem', background: client.color || '#E0E7FF', borderRadius: '50%', border: '4px solid white', boxShadow: 'var(--shadow-md)' }}>
                                <User size={48} color="var(--color-indigo)" />
                            </div>
                            <h2 style={{ color: 'var(--color-text-primary)' }}>{client.name}</h2>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}
