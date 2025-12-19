import React, { useState } from 'react';
import { Box, Typography, Button, Paper, AppBar, Toolbar, Avatar, IconButton } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver';
import CanvasBoard from '../components/CanvasBoard';
import BoomActivity from '../components/BoomActivity';

const ClientBoard = ({ assignedBoard, currentUser, onLogout }) => {
    const [gameMode, setGameMode] = useState(false);

    if (!assignedBoard || assignedBoard.length === 0) {
        return (
            <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', bgcolor: '#e3f2fd' }}>
                <Typography variant="h4" gutterBottom>Hi, {currentUser.name}!</Typography>
                <Typography variant="h6" color="text.secondary">No board assigned yet.</Typography>
                <Button variant="outlined" onClick={onLogout} sx={{ mt: 3 }}>Back</Button>
            </Box>
        );
    }

    return (
        <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#ffffff' }}>
            {/* Child-Friendly Header */}
            <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid #eee' }}>
                <Toolbar>
                    <IconButton onClick={onLogout}>
                        <ArrowBackIcon />
                    </IconButton>
                    <Avatar src={currentUser.image} sx={{ mr: 2 }} />
                    <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 'bold', color: '#333' }}>
                        {currentUser.name}'s Board
                    </Typography>

                    <Button
                        variant={!gameMode ? "contained" : "outlined"}
                        color="primary"
                        startIcon={<RecordVoiceOverIcon />}
                        onClick={() => setGameMode(false)}
                        sx={{ mr: 2, borderRadius: 4, px: 3 }}
                    >
                        Talk
                    </Button>
                    <Button
                        variant={gameMode ? "contained" : "outlined"}
                        color="secondary"
                        startIcon={<SportsEsportsIcon />}
                        onClick={() => setGameMode(true)}
                        sx={{ borderRadius: 4, px: 3 }}
                    >
                        Play
                    </Button>
                </Toolbar>
            </AppBar>

            {/* Main Content */}
            <Box sx={{ flexGrow: 1, position: 'relative', p: 2, bgcolor: '#f7f9f8' }}>
                <Paper
                    elevation={0}
                    sx={{
                        height: '100%',
                        borderRadius: 4,
                        overflow: 'hidden',
                        border: '2px solid #e0e0e0',
                        position: 'relative'
                    }}
                >
                    <CanvasBoard
                        readOnly={true}
                        initialBoardState={assignedBoard}
                    // Key forces re-render if board changes or switching modes if needed, 
                    // but actually we want to keep context. InitialBoardState change should trigger reload.
                    />

                    {/* Game Overlay */}
                    {gameMode && (
                        <BoomActivity
                            items={assignedBoard}
                            onClose={() => setGameMode(false)}
                        />
                    )}
                </Paper>
            </Box>
        </Box>
    );
};

export default ClientBoard;
