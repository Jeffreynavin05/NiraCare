import React from 'react';
import { useTaskAttentionManager } from '../hooks/useTaskAttentionManager';
import { Play } from 'lucide-react';

/**
 * TaskAttentionController
 * 
 * Wraps any activity task. 
 * - Monitors eye contact via Python Sidecar.
 * - Visually pauses the game if attention is lost.
 * - Shows a calming "Look Here" animation.
 */
export default function TaskAttentionController({ isTaskActive, children }) {
    const { isPaused, attentionState, lastSeenSeconds, resumeTimer } = useTaskAttentionManager(isTaskActive);

    // If not paused, just render children normally
    // We strictly use "Simulated Pause" via overlay to avoid unmounting/resetting game state.

    return (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            {/* Debug Indicator (Only visible if task is active) */}
            {isTaskActive && (
                <div style={{
                    position: 'absolute',
                    top: '-25px',
                    right: '10px',
                    fontSize: '0.7rem',
                    color: lastSeenSeconds > 0 ? (isPaused ? 'red' : 'orange') : 'green',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    zIndex: 2000
                }}>
                    <span style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: lastSeenSeconds > 0 ? (isPaused ? 'red' : 'orange') : 'green',
                        display: 'inline-block'
                    }}></span>
                    Sensor: {lastSeenSeconds > 0 ? `${lastSeenSeconds}s away` : 'Active'}
                </div>
            )}

            {/* The Actual Game/Task */}
            <div style={{
                filter: isPaused ? 'blur(8px)' : 'none',
                pointerEvents: isPaused ? 'none' : 'auto', // Disable clicks when paused
                transition: 'all 0.5s ease',
                height: '100%'
            }}>
                {children}
            </div>

            {/* Attention Overlay (Only visible when paused) */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                zIndex: 1000,
                opacity: isPaused ? 1 : 0,
                pointerEvents: isPaused ? 'auto' : 'none',
                transition: 'opacity 0.5s ease'
            }}>
                {isPaused && (
                    <div className="animate-pop text-center">
                        <div style={{
                            fontSize: '4rem',
                            marginBottom: '1rem',
                            animation: 'bounce 2s infinite'
                        }}>
                            👀
                        </div>
                        <h2 style={{
                            color: 'var(--color-primary)',
                            marginBottom: '0.5rem',
                            fontSize: '2rem'
                        }}>
                            Let's look here!
                        </h2>
                        <p style={{
                            color: 'var(--color-text-secondary)',
                            fontSize: '1.2rem'
                        }}>
                            We are waiting for you to look at the screen.
                        </p>

                        {/* Optional Manual Override button for Therapist */}
                        <div style={{ marginTop: '2rem', fontSize: '0.8rem', opacity: 0.5 }}>
                            (Resuming in {3 - resumeTimer}s...)
                        </div>
                    </div>
                )}
            </div>

            <style>{`
                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-20px); }
                }
            `}</style>
        </div>
    );
}
