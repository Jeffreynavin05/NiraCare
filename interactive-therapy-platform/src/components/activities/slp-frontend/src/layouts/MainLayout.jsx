import React, { useState } from 'react';
import {
    Box,
    Drawer,
    AppBar,
    Toolbar,
    Typography,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    IconButton,
    useTheme,
    useMediaQuery,
    CssBaseline,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import CreateIcon from '@mui/icons-material/Create';
import AssignmentIcon from '@mui/icons-material/Assignment';
import BarChartIcon from '@mui/icons-material/BarChart';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';

const drawerWidth = 280;

const MENU_ITEMS = [
    { text: 'Therapist Dashboard', icon: <DashboardIcon />, id: 'dashboard' },
    { text: 'Create Board', icon: <CreateIcon />, id: 'create-board' },
    { text: 'Assign Activity', icon: <AssignmentIcon />, id: 'assign-activity' },
    { text: 'Reports', icon: <BarChartIcon />, id: 'reports' },
    { text: 'Client View', icon: <PersonIcon />, id: 'client-view' },
];

export default function MainLayout({ children, onNavigate, currentPage, onLogout }) {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleNavigation = (pageId) => {
        onNavigate(pageId);
        if (isMobile) {
            setMobileOpen(false);
        }
    };

    const drawerContent = (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Toolbar>
                <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>
                    SLP Authoring
                </Typography>
            </Toolbar>
            <List sx={{ flexGrow: 1, px: 2 }}>
                {MENU_ITEMS.map((item) => (
                    <ListItem key={item.id} disablePadding sx={{ mb: 1 }}>
                        <ListItemButton
                            selected={currentPage === item.id}
                            onClick={() => handleNavigation(item.id)}
                            sx={{
                                borderRadius: 2,
                                py: 1.1,
                                px: 1.5,
                                '&.Mui-selected': {
                                    backgroundColor: theme.palette.primary.light + '20',
                                    color: theme.palette.primary.main,
                                    '&:hover': {
                                        backgroundColor: theme.palette.primary.light + '30',
                                    },
                                    '& .MuiListItemIcon-root': {
                                        color: theme.palette.primary.main,
                                    },
                                },
                            }}
                        >
                            <ListItemIcon
                                sx={{
                                    minWidth: 48,
                                    mr: 1.5,
                                    color: currentPage === item.id ? theme.palette.primary.main : theme.palette.text.secondary,
                                    '& .MuiSvgIcon-root': { fontSize: '20px' }
                                }}
                            >
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText
                                primary={item.text}
                                primaryTypographyProps={{
                                    fontWeight: currentPage === item.id ? 700 : 500,
                                    variant: 'body1'
                                }}
                            />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>

            {onLogout && (
                <Box sx={{ px: 2, pb: 1 }}>
                    <ListItemButton
                        onClick={onLogout}
                        sx={{
                            borderRadius: 2,
                            color: 'error.main',
                            '&:hover': { bgcolor: 'error.light', color: 'error.dark' }
                        }}
                    >
                        <ListItemIcon sx={{ color: 'inherit', minWidth: 48, mr: 1.5 }}>
                            <LogoutIcon />
                        </ListItemIcon>
                        <ListItemText primary="Logout" />
                    </ListItemButton>
                </Box>
            )}

            <Box sx={{ p: 2, borderTop: `1px solid ${theme.palette.divider}` }}>
                <Typography variant="caption" color="text.secondary">
                    v0.1.0 Alpha
                </Typography>
            </Box>
        </Box>
    );

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: theme.palette.background.default }}>
            <CssBaseline />

            {/* AppBar - Mobile Only or Global if needed */}
            <AppBar
                position="fixed"
                sx={{
                    width: { md: `calc(100% - ${drawerWidth}px)` },
                    ml: { md: `${drawerWidth}px` },
                    boxShadow: 'none',
                    backgroundColor: theme.palette.background.default,
                    color: theme.palette.text.primary,
                    borderBottom: `1px solid ${theme.palette.divider}`,
                    display: { md: 'none' }
                }}
            >
                <Toolbar>
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ mr: 2, display: { md: 'none' } }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography variant="h6" noWrap component="div">
                        {MENU_ITEMS.find(item => item.id === currentPage)?.text}
                    </Typography>
                </Toolbar>
            </AppBar>

            {/* Navigation Drawer */}
            <Box
                component="nav"
                sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
            >
                {/* Mobile Drawer */}
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{ keepMounted: true }}
                    sx={{
                        display: { xs: 'block', md: 'none' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                    }}
                >
                    {drawerContent}
                </Drawer>

                {/* Desktop Drawer */}
                <Drawer
                    variant="permanent"
                    sx={{
                        display: { xs: 'none', md: 'block' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: 'none', boxShadow: '1px 0 10px rgba(0,0,0,0.02)' },
                    }}
                    open
                >
                    {drawerContent}
                </Drawer>
            </Box>

            {/* Main Content Area */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    width: { md: `calc(100% - ${drawerWidth}px)` },
                    mt: { xs: 7, md: 0 } // Add margin top on mobile for AppBar
                }}
            >
                <Toolbar sx={{ display: { xs: 'none', md: 'block' }, mb: 4 }}>
                    <Typography variant="h4" fontWeight="bold">
                        {MENU_ITEMS.find(item => item.id === currentPage)?.text}
                    </Typography>
                </Toolbar>

                {children}
            </Box>
        </Box>
    );
}
