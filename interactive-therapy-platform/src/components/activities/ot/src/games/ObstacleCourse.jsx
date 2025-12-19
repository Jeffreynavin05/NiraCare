import React, { useState, useEffect, useRef } from 'react';

// OT Goal: Motor planning (praxis), sequencing, timing, attention, following multi-step instructions.

const CHAR_SPEED = 0.3;
const PROXIMITY_THRESHOLD = 2; // Stop when 2% away from obstacle

// Fixed Obstacles
const OBSTACLES = [
  { id: 1, type: 'Jump', position: 20, label: 'Hurdle' },
  { id: 2, type: 'Crawl', position: 40, label: 'Tunnel' },
  { id: 3, type: 'Balance', position: 60, label: 'Beam' },
  { id: 4, type: 'Climb', position: 80, label: 'Wall' },
];

const ALL_ACTIONS = ['Jump', 'Crawl', 'Balance', 'Climb'];

export default function ObstacleCourse({ onComplete }) {
  const [gameState, setGameState] = useState('start'); // start, playing, paused, completed
  const [characterPos, setCharacterPos] = useState(0);
  const [currentObstacleIndex, setCurrentObstacleIndex] = useState(0);
  const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong' | null
  const [charAction, setCharAction] = useState('run'); // run, jump, crawl, balance, climb
  const [shuffledOptions, setShuffledOptions] = useState([]);

  const requestRef = useRef();

  // Shuffle buttons helper
  const shuffleButtons = () => {
    const shuffled = [...ALL_ACTIONS].sort(() => Math.random() - 0.5);
    setShuffledOptions(shuffled);
  };

  // Initial shuffle
  useEffect(() => {
    shuffleButtons();
  }, []);

  // Shuffle when reaching a new obstacle
  useEffect(() => {
    if (gameState === 'paused') {
      shuffleButtons();
    }
  }, [gameState]);

  // Game Loop
  const animate = () => {
    if (gameState === 'playing') {
      setCharacterPos((prevPos) => {
        const nextPos = prevPos + CHAR_SPEED;
        const nextObstacle = OBSTACLES[currentObstacleIndex];

        // Check collision (stop at obstacle)
        if (nextObstacle && nextPos >= nextObstacle.position - PROXIMITY_THRESHOLD && nextPos < nextObstacle.position) {
          setGameState('paused');
          return nextObstacle.position - PROXIMITY_THRESHOLD;
        }

        // Completion
        if (nextPos >= 95) {
          setGameState('completed');
          if (onComplete) onComplete();
          return 95;
        }

        return nextPos;
      });
    }
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [gameState, currentObstacleIndex]);

  const handleAction = (actionType) => {
    if (gameState !== 'paused') return;

    const currentObstacle = OBSTACLES[currentObstacleIndex];

    if (currentObstacle.type === actionType) {
      // Correct!
      setFeedback('correct');
      setCharAction(actionType.toLowerCase()); // Trigger animation

      setTimeout(() => {
        setCharAction('run');
        setFeedback(null);
        setCurrentObstacleIndex(prev => prev + 1);
        setGameState('playing');
        // Buttons will shuffle automatically due to useEffect on gameState change if we toggled it, 
        // but since we go straight to playing, we might want to shuffle for next time.
        // Actually, shuffling happens when we PAUSE next time.
      }, 1500); // Wait for animation to finish
    } else {
      // Wrong!
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 800);
    }
  };

  const handleStart = () => {
    setGameState('playing');
    setCharacterPos(0);
    setCurrentObstacleIndex(0);
    setCharAction('run');
    setFeedback(null);
  };

  return (
    <div className="card obstacle-game-container">
      <div className="game-screen">
        <div className="sky">
          <div className="cloud c1">☁️</div>
          <div className="cloud c2">☁️</div>
        </div>

        {/* Track Area */}
        <div className="track-container">
          <div className="ground"></div>

          {/* Obstacles */}
          {OBSTACLES.map((obs, idx) => (
            <div
              key={obs.id}
              className={`obstacle-wrapper ${idx < currentObstacleIndex ? 'cleared' : ''}`}
              style={{ left: `${obs.position}%` }}
            >
              {/* CSS Drawn Obstacles */}
              {obs.type === 'Jump' && <div className="obs-shape hurdle"></div>}
              {obs.type === 'Crawl' && <div className="obs-shape tunnel"></div>}
              {obs.type === 'Balance' && <div className="obs-shape beam"></div>}
              {obs.type === 'Climb' && <div className="obs-shape wall"></div>}

              <div className="obs-label">{obs.label}</div>
            </div>
          ))}

          {/* Character */}
          <div
            className={`character ${charAction}`}
            style={{ left: `${characterPos}%` }}
          >
            <div className="char-body">🏃</div>
          </div>

          {/* Finish Line */}
          <div className="finish-line" style={{ left: '95%' }}>🏁</div>
        </div>

        {/* Feedback Overlay */}
        {feedback === 'wrong' && <div className="feedback-flash"></div>}

        {/* Start / Complete Overlay */}
        {gameState === 'start' && (
          <div className="overlay-screen">
            <h3>Ready for the Obstacle Course?</h3>
            <button className="btn-primary" onClick={handleStart}>START RUN</button>
          </div>
        )}
        {gameState === 'completed' && (
          <div className="overlay-screen">
            <h2>🎉 Course Complete!</h2>
            <p>Puzzle Piece Placed 🧩</p>
            <button className="btn-secondary" onClick={handleStart}>Run Again</button>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="controls-panel">
        <p className="instruction-text">
          {gameState === 'paused' ? "Choose the correct action!" : "Go Go Go!"}
        </p>
        <div className="buttons-row">
          {shuffledOptions.map((action) => (
            <button
              key={action}
              className={`action-btn ${action.toLowerCase()}`}
              onClick={() => handleAction(action)}
              disabled={gameState !== 'paused'}
            >
              {action}
              {action === 'Jump' && ' 🦘'}
              {action === 'Crawl' && ' 🐛'}
              {action === 'Balance' && ' ⚖️'}
              {action === 'Climb' && ' 🧗'}
            </button>
          ))}
        </div>
      </div>

      <style jsx>{`
        .obstacle-game-container {
          max-width: 900px;
          margin: 0 auto;
        }
        .game-screen {
          position: relative;
          height: 350px;
          background: linear-gradient(to bottom, #87CEEB 0%, #E0F7FA 80%);
          border-radius: var(--radius-md);
          overflow: hidden;
          margin-bottom: 2rem;
          border: 4px solid #4fc3f7;
          box-shadow: inset 0 0 20px rgba(0,0,0,0.1);
        }
        .sky { position: absolute; width: 100%; height: 100%; pointers-events: none; }
        .cloud { position: absolute; font-size: 3rem; opacity: 0.8; animation: float 20s linear infinite; }
        .c1 { top: 20px; left: -10%; animation-duration: 25s; }
        .c2 { top: 60px; left: -20%; animation-duration: 35s; }
        
        @keyframes float {
            from { transform: translateX(-100px); }
            to { transform: translateX(900px); }
        }

        .track-container {
          position: absolute;
          bottom: 0;
          width: 100%;
          height: 120px;
        }
        .ground {
          position: absolute;
          bottom: 0;
          width: 100%;
          height: 20px;
          background: #795548;
          border-top: 5px solid #5d4037;
        }
        
        /* Character */
        .character {
          position: absolute;
          bottom: 25px; /* On top of ground */
          font-size: 4rem;
          transform: translateX(-50%);
          transition: left 0.05s linear;
          z-index: 20;
          filter: drop-shadow(2px 4px 6px rgba(0,0,0,0.3));
        }
        .character.run .char-body { animation: runBounce 0.5s infinite; }
        
        /* Character Animations */
        .character.jump { animation: jumpArc 1s forwards; }
        .character.crawl { animation: crawlLow 1.5s forwards; }
        .character.balance { animation: wobbleWalk 1.5s forwards; }
        .character.climb { animation: climbWall 1.5s forwards; }

        @keyframes runBounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
        }
        @keyframes jumpArc {
            0% { bottom: 25px; transform: translateX(-50%); }
            50% { bottom: 120px; transform: translateX(-50%); } /* Jump high over hurdle */
            100% { bottom: 25px; transform: translateX(-50%); }
        }
        @keyframes crawlLow {
            0% { transform: translateX(-50%) scaleY(1); }
            20% { transform: translateX(-50%) scaleY(0.4); } 
            80% { transform: translateX(-50%) scaleY(0.4); }
            100% { transform: translateX(-50%) scaleY(1); }
        }
        @keyframes wobbleWalk {
            0% { transform: translateX(-50%) rotate(0deg); }
            25% { transform: translateX(-50%) rotate(15deg); }
            50% { transform: translateX(-50%) rotate(-15deg); }
            75% { transform: translateX(-50%) rotate(10deg); }
            100% { transform: translateX(-50%) rotate(0deg); }
        }
        @keyframes climbWall {
             0% { bottom: 25px; }
             40% { bottom: 140px; } /* Up */
             60% { bottom: 140px; transform: translateX(-30%); } /* Over */
             100% { bottom: 25px; } /* Down */
        }

        /* OBSTACLES CSS SHAPES */
        .obstacle-wrapper {
            position: absolute;
            bottom: 25px;
            transform: translateX(-50%);
            display: flex;
            flex-direction: column;
            align-items: center;
            z-index: 10;
        }
        .obs-shape {
            box-shadow: 2px 2px 5px rgba(0,0,0,0.2);
        }
        
        .hurdle {
            width: 15px;
            height: 60px;
            background: repeating-linear-gradient(45deg, #d32f2f, #d32f2f 10px, #fff 10px, #fff 20px);
            border: 2px solid #b71c1c;
            border-radius: 5px;
        }
        
        .tunnel {
            width: 80px;
            height: 50px;
            background: #ffa726;
            border: 3px solid #e65100;
            border-radius: 40px 40px 0 0;
            margin-bottom: 0;
        }
        
        .beam {
            width: 120px;
            height: 15px;
            background: #fdd835;
            border: 2px solid #fbc02d;
            border-radius: 5px;
            margin-bottom: 10px; /* Lifted slightly */
            box-shadow: 0 10px 0 rgba(0,0,0,0.1); /* Fake height */
        }
        
        .wall {
            width: 40px;
            height: 130px;
            background: #42a5f5;
            border: 3px solid #1565c0;
            border-radius: 5px;
            background-image: linear-gradient(#1565c0 1px, transparent 1px), linear-gradient(90deg, #1565c0 1px, transparent 1px);
            background-size: 20px 20px;
        }
        
        .obs-label {
            margin-top: 5px;
            background: rgba(255,255,255,0.8);
            font-size: 0.8rem;
            font-weight: bold;
            padding: 2px 6px;
            border-radius: 4px;
        }
        
        .obstacle-wrapper.cleared {
            opacity: 0.5;
            filter: grayscale(0.8);
        }

        .finish-line {
            position: absolute;
            bottom: 25px;
            font-size: 3rem;
        }

        /* UI Overlays */
        .overlay-screen {
            position: absolute;
            top: 0; left: 0;
            width: 100%; height: 100%;
            background: rgba(255,255,255,0.85);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            z-index: 50;
        }
        .feedback-flash {
            position: absolute;
            top: 0; left: 0;
            width: 100%; height: 100%;
            background: rgba(255, 0, 0, 0.3);
            z-index: 40;
            animation: flash 0.3s;
        }
        @keyframes flash { from { opacity: 1; } to { opacity: 0; } }

        /* Controls */
        .controls-panel { text-align: center; }
        .instruction-text {
            font-size: 1.5rem;
            font-weight: bold;
            color: var(--color-text);
            min-height: 2rem;
            margin-bottom: 1rem;
        }
        .buttons-row {
            display: flex;
            justify-content: center;
            gap: 1.5rem;
            margin-top: 1rem;
        }
        .action-btn {
            padding: 1rem 2rem;
            font-size: 1.2rem;
            border-radius: var(--radius-lg);
            border: none;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s;
            box-shadow: 0 4px 0 rgba(0,0,0,0.2);
            background: white;
            color: #333;
            font-weight: bold;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.5rem;
        }
        .action-btn:active {
            transform: translateY(4px);
            box-shadow: none;
        }
        .action-btn:disabled {
            opacity: 0.6;
            cursor: default;
            transform: none;
            box-shadow: none;
            background: #eee;
        }
        
        .action-btn.jump { background: #ffebee; color: #c62828; }
        .action-btn.crawl { background: #fff3e0; color: #ef6c00; }
        .action-btn.balance { background: #fffde7; color: #558b2f; }
        .action-btn.climb { background: #e3f2fd; color: #1565c0; }

      `}</style>
    </div>
  );
}
