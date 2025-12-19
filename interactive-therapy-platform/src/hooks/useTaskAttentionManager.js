import { useState, useEffect, useRef } from 'react';

/**
 * useTaskAttentionManager
 * 
 * Polls the local Python "Smart Sensor" (attention_detector.py) to track eye contact.
 * - Fails silently (Fail Open) if sensor is not running.
 * - Pauses task if distraction > 5s.
 * - Resumes task if attention > 5s (cool down).
 */
export function useTaskAttentionManager(isTaskActive) {
    const [isPaused, setIsPaused] = useState(false);
    const [attentionState, setAttentionState] = useState('ATTENTIVE'); // ATTENTIVE, DISTRACTED, AWAY_TOO_LONG
    const [lastSeenSeconds, setLastSeenSeconds] = useState(0);
    const [resumeTimer, setResumeTimer] = useState(0);

    // Config
    const SENSOR_URL = 'http://localhost:5001/status';
    const POLL_INTERVAL = 1000;
    const PAUSE_THRESHOLD_SECONDS = 5; // Pause after this many seconds of "AWAY_TOO_LONG"
    const RESUME_COOLDOWN_SECONDS = 3; // Resume after 3 seconds of sustained attention

    // Internal tracking
    const distractedTimerRef = useRef(0);
    const attentionTimerRef = useRef(0);

    useEffect(() => {
        let intervalId;

        // Lifecycle: Start Camera on Mount, Stop on Unmount
        if (isTaskActive) {
            fetch('http://localhost:5001/start', { method: 'POST' }).catch(e => console.warn("Cam Start Failed", e));
        }

        const checkAttention = async () => {
            if (!isTaskActive) return;

            try {
                const response = await fetch(SENSOR_URL);
                if (!response.ok) throw new Error("Sensor Error");

                const data = await response.json();
                // data format expected: { attention_state: "ATTENTIVE"|"DISTRACTED"|"AWAY_TOO_LONG", seconds_since_last_seen: 0.5 }

                const state = data.attention_state;
                const secondsAway = data.seconds_since_last_seen;

                setAttentionState(state);
                setLastSeenSeconds(secondsAway);

                // --- LOGIC ENGINE ---

                // 1. DISTRACTION HANDLING
                // Trust the Python sensor's timer directly.
                // If Python says they've been away for > PAUSE_THRESHOLD_SECONDS (e.g. 5s), PAUSE.
                if (secondsAway >= PAUSE_THRESHOLD_SECONDS) {
                    if (!isPaused) {
                        console.log(`[Attention] Pausing task - User away for ${secondsAway}s`);
                        setIsPaused(true);
                    }
                }

                // 2. RESUME / COOL DOWN
                // If we are paused, we need sustained attention to resume.
                if (state === 'ATTENTIVE' && isPaused) {
                    // Timer logic for resume stays local because Python just says "ATTENTIVE" immediately
                    attentionTimerRef.current += 1;
                    setResumeTimer(attentionTimerRef.current);
                    console.log(`[Attention] Cooldown: ${attentionTimerRef.current}/${RESUME_COOLDOWN_SECONDS}`);

                    if (attentionTimerRef.current >= RESUME_COOLDOWN_SECONDS) { // 3 seconds of good behavior to resume
                        console.log("[Attention] Resuming task - Good attention detected.");
                        setIsPaused(false);
                        attentionTimerRef.current = 0;
                        setResumeTimer(0);
                    }
                } else {
                    // Reset cool down if they look away during cool down, or if not paused
                    attentionTimerRef.current = 0;
                    setResumeTimer(0);
                }

            } catch (error) {
                // SENSOR OFF / ERROR -> FAIL OPEN
                // If we can't connect, assume the child is fine. Do not block therapy.
                // console.warn("[Attention] Sensor disconnect - ignoring attention logic.");
                if (isPaused) setIsPaused(false); // Auto-resume if sensor dies
            }
        };

        if (isTaskActive) {
            intervalId = setInterval(checkAttention, POLL_INTERVAL);
        } else {
            // Reset everything if task stops
            setIsPaused(false);
            setAttentionState('ATTENTIVE');
            distractedTimerRef.current = 0;
            attentionTimerRef.current = 0;
            setResumeTimer(0);
        }

        return () => {
            clearInterval(intervalId);
            if (isTaskActive) {
                // If we are unmounting or task stops, kill the camera
                fetch('http://localhost:5001/stop', { method: 'POST' }).catch(e => console.warn("Cam Stop Failed", e));
            }
        };
    }, [isTaskActive, isPaused]);

    return {
        isPaused,
        attentionState,
        lastSeenSeconds,
        resumeTimer
    };
}
