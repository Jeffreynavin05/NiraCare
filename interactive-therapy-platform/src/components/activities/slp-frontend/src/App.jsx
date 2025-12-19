import React, { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import MainLayout from './layouts/MainLayout';
import { Dashboard, CreateBoard, AssignActivity, Reports, ClientView } from './pages/Pages';
import Home from './pages/Home';
import ClientLogin from './pages/ClientLogin';
import ClientBoard from './pages/ClientBoard';
import theme from './theme/theme';

function App() {
  const [role, setRole] = useState(null); // 'therapist' | 'client' | null
  const [clientUser, setClientUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');

  // Shared state for demo
  const [assignedBoards, setAssignedBoards] = useState({});

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === 'client') {
      setClientUser(null); // Reset client user on role switch
    }
  };

  const handleClientSelect = (user) => {
    setClientUser(user);
  };

  const handleLogout = () => {
    setRole(null);
    setClientUser(null);
    setCurrentPage('dashboard');
  };

  const handleAssignBoard = (boardData, clientId) => {
    console.log(`App: Assigning board to ${clientId}`, boardData);
    setAssignedBoards(prev => ({
      ...prev,
      [clientId]: boardData
    }));
    // Optional: Switch to dashboard or show success message?
    // alert(`Board assigned to client successfully!`);
    setCurrentPage('dashboard');
  };

  const renderTherapistApp = () => {
    const renderPage = () => {
      switch (currentPage) {
        case 'dashboard':
          return <Dashboard assignedBoards={assignedBoards} />;
        case 'create-board':
          return <CreateBoard onAssignBoard={handleAssignBoard} />;
        case 'assign-activity':
          return <AssignActivity />;
        case 'reports':
          return <Reports />;
        case 'client-view':
          return <ClientView />;
        default:
          return <Dashboard />;
      }
    };

    return (
      <MainLayout onNavigate={setCurrentPage} currentPage={currentPage}>
        {/* Pass onLogout to MainLayout if we want a logout button there later */}
        {renderPage()}
      </MainLayout>
    );
  };

  const renderClientApp = () => {
    if (!clientUser) {
      return <ClientLogin onSelectClient={handleClientSelect} />;
    }
    return (
      <ClientBoard
        currentUser={clientUser}
        assignedBoard={assignedBoards[clientUser.id]}
        onLogout={handleLogout}
      />
    );
  };

  return (
    <ThemeProvider theme={theme}>
      {!role && <Home onSelectRole={handleLogin} />}
      {role === 'therapist' && renderTherapistApp()}
      {role === 'client' && renderClientApp()}
    </ThemeProvider>
  );
}

export default App;
