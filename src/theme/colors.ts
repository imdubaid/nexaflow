export const colors = {
    base: {
        white: '#FFFFFF',
        black: '#000000',
    },

    primary: {
        main: '#0A0E1A',
        light: '#1A1A3E',
        dark: '#050812',
    },

    secondary: {
        main: '#FFFFFF',
        light: '#F8FAFC',
        dark: '#E2E8F0',
    },

    accent: {
        purple: '#7c3aed',
        cyan: '#00D4FF',
        lavender: '#a78bfa',
    },

    surface: {
        page: '#111827',
        card: '#202837',
        elevated: '#263244',
        inset: '#0F172A',
        muted: '#374151',
    },

    background: {
        default: '#FFFFFF',
        paper: '#F8F9FC',
        gradient: 'linear-gradient(135deg, #F0F4FF 0%, #FFFFFF 100%)',
    },

    text: {
        primary: '#1A1A2E',
        secondary: '#6b7280',
        light: '#9CA3AF',
        white: '#FFFFFF',
    },

    border: {
        light: '#E5E7EB',
        default: '#D1D5DB',
    },

    shadow: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 4px 6px rgba(0,0,0,0.07)',
        lg: '0 10px 25px rgba(0,0,0,0.08)',
        xl: '0 20px 60px rgba(0,0,0,0.1)',
    },

    pages: {
        home: {
            background: {
                navyblue: '#121727',
                lotion: '#fafafa',
                magnolia: '#f5f3ff',
            },
        },
    },
} as const;
