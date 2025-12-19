import React, { useState, useEffect } from 'react';

// OT Goal: Cognitive processing, listening comprehension, visual discrimination, object recognition.

const QUESTIONS = [
  {
    id: 1,
    clue: "I am the King of Fruits. I am yellow and sweet.",
    answer: "Mango",
    options: [
      { label: "🥭", name: "Mango" },
      { label: "🍌", name: "Banana" },
      { label: "🍎", name: "Apple" }
    ]
  },
  {
    id: 2,
    clue: "I have 3 wheels and run on the road correctly.",
    answer: "Auto",
    options: [
      { label: "🛺", name: "Auto" },
      { label: "🚌", name: "Bus" },
      { label: "🚲", name: "Cycle" }
    ]
  },
  {
    id: 3,
    clue: "You hit a ball with me in cricket.",
    answer: "Bat",
    options: [
      { label: "🏏", name: "Bat" },
      { label: "🏸", name: "Racket" },
      { label: "🏒", name: "Stick" }
    ]
  },
  {
    id: 4,
    clue: "I am soft, white, and you eat me with Sambar.",
    answer: "Idli",
    options: [
      { label: "🍚", name: "Idli" },
      { label: "🥘", name: "Curry" },
      { label: "🍕", name: "Pizza" }
    ]
  },
  {
    id: 5,
    clue: "I give milk and eat green grass.",
    answer: "Cow",
    options: [
      { label: "🐄", name: "Cow" },
      { label: "🐕", name: "Dog" },
      { label: "🦁", name: "Lion" }
    ]
  },
  {
    id: 6,
    clue: "I carry your tasty lunch to school.",
    answer: "Tiffin",
    options: [
      { label: "🍱", name: "Tiffin" },
      { label: "🎒", name: "Bag" },
      { label: "🍶", name: "Bottle" }
    ]
  },
  {
    id: 7,
    clue: "I take you to school everyday. I am yellow.",
    answer: "Bus",
    options: [
      { label: "🚌", name: "Bus" },
      { label: "🚗", name: "Car" },
      { label: "🚂", name: "Train" }
    ]
  },
  {
    id: 8,
    clue: "I am big, grey, and have a long trunk.",
    answer: "Elephant",
    options: [
      { label: "🐘", name: "Elephant" },
      { label: "🐪", name: "Camel" },
      { label: "🐎", name: "Horse" }
    ]
  },
  {
    id: 9,
    clue: "You use me when it rains.",
    answer: "Umbrella",
    options: [
      { label: "☂️", name: "Umbrella" },
      { label: "🧢", name: "Cap" },
      { label: "🧥", name: "Jacket" }
    ]
  },
  {
    id: 10,
    clue: "I am the national flower of India. I grow in water.",
    answer: "Lotus",
    options: [
      { label: "🪷", name: "Lotus" },
      { label: "🌹", name: "Rose" },
      { label: "🌻", name: "Sunflower" }
    ]
  }
];

export default function GuessThePiece({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null); // true, false, or null
  const [completed, setCompleted] = useState(false);
  const [shuffledOptions, setShuffledOptions] = useState([]);

  const currentQuestion = QUESTIONS[currentIndex];

  // Shuffle options on question change
  useEffect(() => {
    const options = [...currentQuestion.options];
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    setShuffledOptions(options);
  }, [currentIndex]);

  const handleOptionClick = (optionName) => {
    if (isCorrect === true) return;

    setSelectedOption(optionName);

    if (optionName === currentQuestion.answer) {
      setIsCorrect(true);
    } else {
      setIsCorrect(false);
      setTimeout(() => {
        setIsCorrect(null);
        setSelectedOption(null);
      }, 1000);
    }
  };

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setCompleted(true);
      if (onComplete) onComplete();
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="card guess-piece-container completed animate-pop">
        <h2>🎉 All Puzzles Solved!</h2>
        <p>You guessed them all right!</p>
        <button className="btn-primary" onClick={handleRestart}>Play Again</button>
      </div>
    );
  }

  return (
    <div className="card guess-piece-container animate-slide-in">
      <div className="game-header">
        <h3>🧩 Guess the Piece</h3>
        <span className="question-counter">Question {currentIndex + 1} / {QUESTIONS.length}</span>
      </div>

      <div className="clue-box">
        <p>"{currentQuestion.clue}"</p>
      </div>

      <div className="options-grid">
        {shuffledOptions.map((option) => (
          <button
            key={option.name}
            onClick={() => handleOptionClick(option.name)}
            disabled={isCorrect === true}
            className={`option-card ${selectedOption === option.name
              ? (isCorrect === true ? 'correct' : isCorrect === false ? 'wrong' : '')
              : ''
              }`}
          >
            <span className="emoji">{option.label}</span>
            <span className="label">{option.name}</span>
          </button>
        ))}
      </div>

      <div className="feedback-section">
        {isCorrect === true && (
          <div className="feedback-msg success animate-pop">
            ✅ Correct! It is a {currentQuestion.answer}!
          </div>
        )}
        {isCorrect === false && (
          <div className="feedback-msg error animate-pop">
            ❌ Try again!
          </div>
        )}
      </div>

      {isCorrect === true && (
        <div className="next-btn-container">
          <button className="btn-primary animate-slide-in" onClick={handleNext}>
            {currentIndex < QUESTIONS.length - 1 ? "Next Puzzle ➡" : "Finish Game 🎉"}
          </button>
        </div>
      )}

      <style jsx>{`
        .guess-piece-container {
          max-width: 700px;
          margin: 0 auto;
          text-align: center;
        }
        .game-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          border-bottom: 2px solid #eee;
          padding-bottom: 1rem;
        }
        .question-counter {
          font-weight: bold;
          color: var(--color-secondary);
          background: #e0f2f1;
          padding: 5px 10px;
          border-radius: 12px;
        }
        .clue-box {
          background: #fff8e1;
          border: 2px dashed var(--color-accent);
          padding: 1.5rem;
          border-radius: var(--radius-md);
          margin-bottom: 2rem;
          font-size: 1.4rem;
          color: #5d4037;
          font-family: 'Comic Sans MS', 'Itim', cursive, sans-serif;
        }
        .options-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-bottom: 2rem;
        }
        .option-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 1.5rem;
          border: 3px solid #eee;
          background: white;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all 0.2s;
        }
        .option-card:hover:not(:disabled) {
          transform: translateY(-5px);
          border-color: var(--color-secondary);
          box-shadow: var(--shadow-sm);
        }
        .option-card.correct {
          background: #e8f5e9;
          border-color: #2ecc71;
        }
        .option-card.wrong {
          background: #ffebee;
          border-color: #ef5350;
          animation: shake 0.4s;
        }
        .emoji {
          font-size: 3rem;
          margin-bottom: 0.5rem;
        }
        .label {
          font-size: 1.1rem;
          font-weight: 600;
        }
        .feedback-section {
          height: 3rem; 
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 1rem;
        }
        .feedback-msg {
          font-size: 1.3rem;
          font-weight: bold;
          padding: 0.5rem 1.5rem;
          border-radius: 20px;
        }
        .feedback-msg.success { background: #d4edda; color: #155724; }
        .feedback-msg.error { background: #f8d7da; color: #721c24; }
        
        .completed {
          padding: 4rem 2rem;
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
      `}</style>
    </div>
  );
}
