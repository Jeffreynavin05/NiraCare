import React from 'react';
import { Typography, Box, Grid, Card, CardContent, Container } from '@mui/material';

import { DEMO_CLIENTS } from '../data/demoData';
import { Paper, List, ListItem, ListItemAvatar, Avatar, ListItemText, Chip, Divider } from '@mui/material';

export const Dashboard = ({ assignedBoards = {} }) => (
    <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            Therapist Dashboard
        </Typography>

        <Typography variant="body1" paragraph color="text.secondary">
            Welcome back. Manage your demo clients below.
        </Typography>

        <Grid container spacing={3} sx={{ mt: 1 }}>
            {/* Stats Cards - Keeping simple for demo */}
            <Grid item xs={12} sm={6} md={4}>
                <Card sx={{ borderRadius: 2, boxShadow: 2 }}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom>Demo Clients</Typography>
                        <Typography variant="h3" color="primary" sx={{ fontWeight: 700 }}>{DEMO_CLIENTS.length}</Typography>
                    </CardContent>
                </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
                <Card sx={{ borderRadius: 2, boxShadow: 2 }}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom>Assigned Boards</Typography>
                        <Typography variant="h3" color="secondary" sx={{ fontWeight: 700 }}>
                            {Object.keys(assignedBoards).length}
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>

        {/* Client List */}
        <Box sx={{ mt: 4 }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                My Clients
            </Typography>
            <Paper sx={{ borderRadius: 2, overflow: 'hidden' }}>
                <List>
                    {DEMO_CLIENTS.map((client, index) => {
                        const hasBoard = !!assignedBoards[client.id];
                        return (
                            <React.Fragment key={client.id}>
                                <ListItem
                                    secondaryAction={
                                        <Chip
                                            label={hasBoard ? "Board Assigned" : "No Board"}
                                            color={hasBoard ? "success" : "default"}
                                            variant={hasBoard ? "filled" : "outlined"}
                                        />
                                    }
                                >
                                    <ListItemAvatar>
                                        <Avatar src={client.image} />
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary={<Typography variant="h6">{client.name}</Typography>}
                                        secondary={
                                            <React.Fragment>
                                                <Typography component="span" variant="body2" color="text.primary">
                                                    {client.age} years old • {client.diagnosis}
                                                </Typography>
                                                <br />
                                                Goal: {client.goals}
                                            </React.Fragment>
                                        }
                                    />
                                </ListItem>
                                {index < DEMO_CLIENTS.length - 1 && <Divider component="li" />}
                            </React.Fragment>
                        );
                    })}
                </List>
            </Paper>
        </Box>
    </Container>
);

export { default as CreateBoard } from './CreateBoard';

export const AssignActivity = () => (
    <Box>
        <Typography variant="body1">
            Select a client and assign a board or activity.
        </Typography>
    </Box>
);

export const Reports = () => (
    <Box>
        <Typography variant="body1">
            Client progress reports and usage analytics.
        </Typography>
    </Box>
);

export const ClientView = () => (
    <Box>
        <Typography variant="body1">
            Simplified view for clients to interact with assigned boards.
        </Typography>
    </Box>
);
