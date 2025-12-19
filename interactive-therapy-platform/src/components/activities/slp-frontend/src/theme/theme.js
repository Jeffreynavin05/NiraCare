import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#00796B', // Teal - Calm and professional
            light: '#48A999',
            dark: '#004C40',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#FFB300', // Amber - Warm and inviting
            light: '#FFE54C',
            dark: '#C68400',
            contrastText: '#000000',
        },
        background: {
            default: '#F5F5F5', // Soft grey background
            paper: '#FFFFFF',
        },
        text: {
            primary: '#333333',
            secondary: '#666666',
        },
    },
    typography: {
        fontFamily: '"Open Sans", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontFamily: '"Poppins", sans-serif',
            fontWeight: 600,
            fontSize: '2.5rem',
            color: '#333333',
        },
        h2: {
            fontFamily: '"Poppins", sans-serif',
            fontWeight: 600,
            fontSize: '2rem',
            color: '#333333',
        },
        h3: {
            fontFamily: '"Poppins", sans-serif',
            fontWeight: 500,
            fontSize: '1.75rem',
        },
        body1: {
            fontSize: '1.125rem', // Larger text for accessibility
            lineHeight: 1.6,
        },
        button: {
            textTransform: 'none', // More friendly than all-caps
            fontWeight: 600,
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    padding: '8px 16px',
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                },
            },
        },
    },
});

export default theme;
