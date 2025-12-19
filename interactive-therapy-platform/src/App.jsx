import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import TherapistDashboard from './pages/therapist/Dashboard';
import ClientDetail from './pages/therapist/ClientDetail';
import AACBoardManager from './pages/therapist/AACBoardManager';
import AACBoardEditor from './pages/therapist/AACBoardEditor';
import AACBulkImport from './pages/therapist/AACBulkImport';
import ClientSelect from './pages/ClientSelect';
import ClientTaskView from './pages/client/TaskView';
import CommunicationBoard from './pages/client/CommunicationBoard';
import GuardianLogView from './pages/guardian/Logger';
import OTLanding from './pages/ot/OTLanding';
import GuessThePiecePage from './components/activities/ot/src/pages/GuessThePiecePage';
import ObstacleCoursePage from './components/activities/ot/src/pages/ObstacleCoursePage';
import RoutineSequencingPage from './components/activities/ot/src/pages/RoutineSequencingPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />

          <Route path="therapist">
            <Route index element={<TherapistDashboard />} />
            <Route path="client/:id" element={<ClientDetail />} />
            <Route path="aac-boards" element={<AACBoardManager />} />
            <Route path="aac-board/:id" element={<AACBoardEditor />} />
            <Route path="aac-import" element={<AACBulkImport />} />
          </Route>

          <Route path="client">
            <Route index element={<ClientSelect />} />
            <Route path=":id" element={<ClientTaskView />} />
            <Route path=":id/communication/:boardId" element={<CommunicationBoard />} />
          </Route>

          <Route path="guardian">
            <Route index element={<ClientSelect />} />
            <Route path=":id" element={<GuardianLogView />} />
          </Route>

          <Route path="ot">
            <Route index element={<OTLanding />} />
            <Route path="guess-the-piece" element={<GuessThePiecePage />} />
            <Route path="obstacle-course" element={<ObstacleCoursePage />} />
            <Route path="routine-sequencing" element={<RoutineSequencingPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
