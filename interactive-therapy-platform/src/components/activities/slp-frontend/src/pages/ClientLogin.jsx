import React from 'react';
import { Box, Typography, Container, Grid, Paper, Avatar } from '@mui/material';
import { DEMO_CLIENTS } from '../data/demoData';

const ClientLogin = ({ onSelectClient }) => {
    return (
        <Container maxWidth="md" sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', py: 4 }}>
            <Box sx={{ textAlign: 'center', mb: 6 }}>
                <Typography variant="h3" fontWeight="800" color="primary" gutterBottom>
                    Who is playing?
                </Typography>
                <Typography variant="h6" color="text.secondary">
                    Select your profile to start.
                </Typography>
            </Box>

            <Grid container spacing={4} justifyContent="center">
                {DEMO_CLIENTS.map((client) => (
                    <Grid item key={client.id} xs={12} sm={6}>
                        <Paper
                            elevation={3}
                            sx={{
                                p: 4,
                                textAlign: 'center',
                                cursor: 'pointer',
                                borderRadius: 4,
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    transform: 'scale(1.03)',
                                    boxShadow: 8,
                                    bgcolor: '#f5fbff'
                                }
                            }}
                            onClick={() => onSelectClient(client)}
                        >
                            <Avatar
                                src={client.image}
                                sx={{ width: 120, height: 120, mx: 'auto', mb: 2, border: '4px solid #fff', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            />
                            <Typography variant="h4" fontWeight="bold" color="text.primary">
                                {client.name}
                            </Typography>
                        </Paper>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
};

export default ClientLogin;
