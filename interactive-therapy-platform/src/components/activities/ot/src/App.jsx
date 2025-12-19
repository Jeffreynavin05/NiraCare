import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import GuessThePiecePage from './pages/GuessThePiecePage';
import ObstacleCoursePage from './pages/ObstacleCoursePage';
import RoutineSequencingPage from './pages/RoutineSequencingPage';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🇮🇳 Indian Interactive Therapy</h1>
        <p>Fun & Learn for Indian Kids</p>
      </header>

      <main>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/guess-the-piece" replace />} />
            <Route path="/guess-the-piece" element={<GuessThePiecePage />} />
            <Route path="/obstacle-course" element={<ObstacleCoursePage />} />
            <Route path="/routine-sequencing" element={<RoutineSequencingPage />} />
          </Routes>
        </BrowserRouter>
      </main>
    </div>
  );
}

export default App;
