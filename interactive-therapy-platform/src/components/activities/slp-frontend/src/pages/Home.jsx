import React from 'react';
import { Box, Typography, Button, Container, Paper, Grid } from '@mui/material';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import SchoolIcon from '@mui/icons-material/School';
import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople';

const Home = ({ onSelectRole }) => {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #e0f7fa 0%, #fff8e1 100%)',
                p: 2
            }}
        >
            <Container maxWidth="md">
                <Box sx={{ textAlign: 'center', mb: 8 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 2 }}>
                        <HealthAndSafetyIcon sx={{ fontSize: 60, color: 'primary.main', mr: 2 }} />
                        <Typography variant="h2" component="h1" fontWeight="800" color="text.primary">
                            Vaani
                        </Typography>
                    </Box>
                    <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
                        Culturally relevant AAC & Therapy tools for Indian languages.
                        Empowering communication for everyone.
                    </Typography>
                </Box>

                <Grid container spacing={4} justifyContent="center">
                    {/* Therapist Login */}
                    <Grid item xs={12} md={5}>
                        <Paper
                            elevation={3}
                            sx={{
                                p: 4,
                                textAlign: 'center',
                                height: '100%',
                                cursor: 'pointer',
                                transition: 'transform 0.2s, box-shadow 0.2s',
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: 6
                                }
                            }}
                            onClick={() => onSelectRole('therapist')}
                        >
                            <SchoolIcon sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
                            <Typography variant="h4" fontWeight="bold" gutterBottom>
                                Therapist
                            </Typography>
                            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                                Login to manage clients, create bilingual boards, and assign activities.
                            </Typography>
                            <Button variant="contained" size="large" fullWidth>
                                Login as Therapist
                            </Button>
                        </Paper>
                    </Grid>

                    {/* Client Login */}
                    <Grid item xs={12} md={5}>
                        <Paper
                            elevation={3}
                            sx={{
                                p: 4,
                                textAlign: 'center',
                                height: '100%',
                                cursor: 'pointer',
                                transition: 'transform 0.2s, box-shadow 0.2s',
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: 6
                                }
                            }}
                            onClick={() => onSelectRole('client')}
                        >
                            <EmojiPeopleIcon sx={{ fontSize: 80, color: 'secondary.main', mb: 2 }} />
                            <Typography variant="h4" fontWeight="bold" gutterBottom>
                                Client
                            </Typography>
                            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                                Login to access your assigned AAC boards and practice activities.
                            </Typography>
                            <Button variant="contained" color="secondary" size="large" fullWidth>
                                Login as Client
                            </Button>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Home;
