import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';

function ChildTaskPlay() {
    const { taskId } = useParams();
    const [showCelebration, setShowCelebration] = useState(false);

    const handleComplete = () => {
        setShowCelebration(true);
    };

    return (
        <>
            <Header />
            <div className="container child-container centered">
                {!showCelebration ? (
                    <div className="task-play-area">
                        <div className="play-header">
                            <Link to="/child/tasks" className="back-link">Exit</Link>
                            <h1 className="play-title">Task {taskId}</h1>
                        </div>

                        <div className="play-placeholder">
                            <div className="play-content-mock">
                                <span style={{ fontSize: '4rem' }}>🧩</span>
                                <p>Drag the shapes here!</p>
                                {/* Simulation button */}
                                <button className="complete-btn" onClick={handleComplete}>
                                    I'm Done!
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="celebration-modal">
                        <div className="celebration-content">
                            <div className="confetti">🎉 🎊 🎉</div>
                            <h1 className="celebration-title">Congratulations!</h1>
                            <p className="celebration-subtext">You did a great job</p>
                            <Link to="/child" className="home-btn">Go Home</Link>
                        </div>
                    </div>
                )}
            </div>
            <style>{`
        .celebration-modal {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(255, 255, 255, 0.95);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          animation: fadeIn 0.5s ease;
        }
        .celebration-content {
          text-align: center;
          padding: 3rem;
          background: #fff;
          border-radius: 40px;
          box-shadow: 0 20px 60px rgba(233, 196, 106, 0.3);
          border: 4px solid var(--color-turmeric);
        }
        .confetti {
          font-size: 3rem;
          margin-bottom: 1rem;
          animation: bounce 1s infinite;
        }
        .celebration-title {
          font-size: 2.5rem;
          color: var(--color-terracotta);
          margin-bottom: 0.5rem;
        }
        .celebration-subtext {
          font-size: 1.5rem;
          color: var(--color-text-muted);
          margin-bottom: 2rem;
        }
        .home-btn {
          display: inline-block;
          background: var(--color-peacock-blue);
          color: white;
          padding: 1rem 3rem;
          border-radius: 50px;
          font-size: 1.25rem;
          font-weight: bold;
          text-decoration: none;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
        </>
    );
}

export default ChildTaskPlay;
