import React, { useState } from 'react';
import {
    Box,
    Button,
    AppBar,
    Toolbar,
    Typography,
    Grid,
    Paper,
    ToggleButton,
    ToggleButtonGroup,
    Divider,
    Container
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SaveIcon from '@mui/icons-material/Save';
import VisibilityIcon from '@mui/icons-material/Visibility';
import LanguageIcon from '@mui/icons-material/Language';
import AACCard from '../components/AACCard';
import AddCardModal from '../components/AddCardModal';
import CanvasBoard from '../components/CanvasBoard';

const CreateBoard = () => {
    const [cards, setCards] = useState([
        // Initial example card
        { id: 1, labelEnglish: 'Eat', labelNative: 'சாப்பிடு', image: null }
    ]);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedCardId, setSelectedCardId] = useState(null);
    const [activeLanguage, setActiveLanguage] = useState('en'); // 'en' or 'ta'

    const handleAddCard = (newCard) => {
        setCards([...cards, { ...newCard, id: Date.now() }]);
    };

    const handleDragStart = (e, card) => {
        e.dataTransfer.setData('application/json', JSON.stringify(card));
    };

    const handleLanguageChange = (event, newLang) => {
        if (newLang !== null) {
            setActiveLanguage(newLang);
        }
    };

    return (
        <Container maxWidth="lg" sx={{ height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column', py: 2 }}>
            {/* Action Bar */}
            <AppBar position="static" color="default" sx={{ borderRadius: 2, mb: 2, boxShadow: 1 }} elevation={1}>
                <Toolbar sx={{ gap: 2 }}>
                    <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
                        Create AAC Board
                    </Typography>

                    {/* Language Toggle */}
                    <Box sx={{ mr: 1, display: 'flex', alignItems: 'center' }}>
                        <LanguageIcon sx={{ mr: 1, color: 'text.secondary' }} />
                        <ToggleButtonGroup
                            value={activeLanguage}
                            exclusive
                            onChange={handleLanguageChange}
                            size="small"
                            aria-label="language"
                        >
                            <ToggleButton value="en">
                                English
                            </ToggleButton>
                            <ToggleButton value="ta">
                                Tamil
                            </ToggleButton>
                        </ToggleButtonGroup>
                    </Box>

                    <Button
                        startIcon={<AddIcon />}
                        variant="contained"
                        color="primary"
                        onClick={() => setModalOpen(true)}
                    >
                        Add Card
                    </Button>
                    <Button
                        startIcon={<VisibilityIcon />}
                        variant="outlined"
                        disabled
                        sx={{ ml: 1 }}
                    >
                        Preview
                    </Button>
                    <Button
                        startIcon={<SaveIcon />}
                        variant="contained"
                        color="secondary"
                        disabled
                        sx={{ ml: 1 }}
                    >
                        Save
                    </Button>
                </Toolbar>
            </AppBar>

            {/* Main Workspace */}
            <Grid container spacing={2} sx={{ flexGrow: 1, height: '100%' }}>
                {/* Left Panel: Card Palette */}
                <Grid item xs={12} md={4} sx={{ height: '100%' }}>
                    <Paper
                        elevation={2}
                        sx={{
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            bgcolor: '#fff',
                            overflow: 'hidden',
                            borderRadius: 3,
                            p: 1
                        }}
                    >
                        <Box sx={{ p: 2, borderBottom: '1px solid #eee' }}>
                            <Typography variant="h6" fontWeight={700}>Card Palette</Typography>
                            <Typography variant="body2" color="text.secondary">Drag cards to the canvas</Typography>
                        </Box>
                        <Box
                            sx={{
                                p: 2,
                                flexGrow: 1,
                                overflowY: 'auto',
                                display: 'flex',
                                flexWrap: 'wrap',
                                justifyContent: 'flex-start',
                                alignContent: 'flex-start'
                            }}
                        >
                            {cards.map((card) => (
                                <Box
                                    key={card.id}
                                    draggable
                                    onDragStart={(e) => handleDragStart(e, card)}
                                    sx={{ cursor: 'grab', width: 170 }}
                                >
                                    <AACCard
                                        {...card}
                                        selected={selectedCardId === card.id}
                                        onClick={() => setSelectedCardId(card.id)}
                                    />
                                </Box>
                            ))}
                            {cards.length === 0 && (
                                <Typography color="text.secondary" sx={{ p: 2, width: '100%', textAlign: 'center' }}>
                                    No cards yet. Click "Add Card" to create one.
                                </Typography>
                            )}
                        </Box>
                    </Paper>
                </Grid>

                {/* Right Panel: Fabric.js Canvas */}
                <Grid item xs={12} md={8} sx={{ height: '100%' }}>
                    <Paper
                        elevation={0}
                        sx={{
                            height: '100%',
                            bgcolor: '#fff',
                            border: '1px solid #e6e6e6',
                            borderRadius: 3,
                            overflow: 'hidden',
                            p: 2,
                            display: 'flex',
                            flexDirection: 'column'
                        }}
                    >
                        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 1 }}>
                            Workspace
                        </Typography>
                        <Box sx={{ flexGrow: 1, bgcolor: '#f7f9f8', borderRadius: 2, p: 1 }}>
                            <CanvasBoard activeLanguage={activeLanguage} />
                        </Box>
                    </Paper>
                </Grid>
            </Grid>

            {/* Add Card Modal */}
            <AddCardModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                onSave={handleAddCard}
            />
    </Container>
    );
};

export default CreateBoard;
