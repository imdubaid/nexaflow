import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
    palette: {
        primary: {
            light: '#1A1A3E',
            main: '#0A0E1A',
            dark: '#050812',
        },

        secondary: {
            light: '#F8FAFC',
            main: '#FFFFFF',
            dark: '#E2E8F0',
        },

        accent: {
            purple: {
                light: '#ddd6fe',
                main: '#a78bfa',
                dark: '#7c3aed',
            },
            blue: { main: '#60a5fa' },
        },

        gradient: {
            voilet: `linear-gradient(135deg, #111827 0%, #312e81 55%, #7c3aed 100%);`,
        },

        background: {
            default: '#FFFFFF',
            paper: '#F8F9FC',
            navyblue: '#121727',
            cloudbreak: '#f5f3ff',
            drwhite: '#fafafa',
        },

        surface: {
            navyblue: '#202837',
        },

        text: {
            primary: '#1A1A2E',
            secondary: '#6b7280',
        },
    },

    typography: {
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        h1: {
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
        },
        body1: {
            fontSize: 18,
            lineHeight: 1.6,
        },
        body2: {
            fontSize: 16,
            lineHeight: 1.5,
        },
        caption: {
            fontSize: 14,
            lineHeight: 1.5,
        },
        button: {
            fontSize: 16,
            fontWeight: 600,
            textTransform: 'none',
        },
    },
    breakpoints: {
        keys: ['xs', 'sm', 'md', 'xm', 'lg', 'xl', 'mx'],
        values: {
            xs: 0,
            sm: 576,
            md: 768,
            xm: 1024,
            lg: 1280,
            xl: 1440,
            mx: 1920,
        },
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: ({ theme }) => ({
                    borderRadius: 24,
                    padding: '12px 24px',

                    [theme.breakpoints.down('md')]: {
                        fontSize: 14,
                        fontWeight: 500,
                    },
                }),
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
                    padding: '24px',
                },
            },
        },

        MuiTypography: {
            styleOverrides: {
                body1: ({ theme }) => ({
                    [theme.breakpoints.down('md')]: {
                        fontSize: 16,
                    },
                }),
                body2: ({ theme }) => ({
                    [theme.breakpoints.down('md')]: {
                        fontSize: 14,
                    },
                }),
                caption: ({ theme }) => ({
                    [theme.breakpoints.down('md')]: {
                        fontSize: 12,
                    },
                }),
            },
        },
    },
});

export default theme;
