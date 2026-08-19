import { createTheme } from '@mui/material/styles';
import { colors } from './colors';
import { typography } from './typography';

export const theme = createTheme({
    palette: {
        primary: {
            main: colors.primary.main,
            light: colors.primary.light,
            dark: colors.primary.dark,
        },
        secondary: {
            main: colors.secondary.main,
            light: colors.secondary.light,
            dark: colors.secondary.dark,
        },
        background: {
            default: colors.background.default,
            paper: colors.background.paper,
        },
        text: {
            primary: colors.text.primary,
            secondary: colors.text.secondary,
        },
    },
    typography: {
        fontFamily: typography.fontFamily,
        h1: typography.h1,
        h2: typography.h2,
        h3: typography.h3,
        h4: typography.h4,
        body1: typography.body1,
        body2: typography.body2,
        caption: typography.caption,
        button: typography.button,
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
    shadows: {
        0: 'none',
        1: colors.shadow.sm,
        2: colors.shadow.md,
        3: colors.shadow.lg,
        4: colors.shadow.xl,
    } as any,
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    textTransform: 'none',
                    fontWeight: 600,
                    padding: '12px 24px',
                },
                colorPrimary: {
                    backgroundColor: colors.primary.main,
                    '&:hover': {
                        backgroundColor: colors.primary.light,
                    },
                },
                colorSecondary: {
                    backgroundColor: colors.secondary.main,
                    '&:hover': {
                        backgroundColor: colors.secondary.dark,
                    },
                },
                outlined: {
                    borderColor: colors.border.default,
                    '&:hover': {
                        borderColor: colors.primary.main,
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    boxShadow: colors.shadow.md,
                    padding: '24px',
                },
            },
        },
    },
});

export default theme;
