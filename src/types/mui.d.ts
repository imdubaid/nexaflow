import '@mui/material/styles';
import { SimplePaletteColorOptions } from '@mui/material/styles';
import { PaletteColorOptions } from '@mui/material/styles';

// Extended theme interface definitions
declare module '@mui/material/styles' {
    interface BreakpointOverrides {
        xs: true;
        sm: true;
        md: true;
        xm: true;
        lg: true;
        xl: true;
        mx: true;
    }

    interface TypeBackground {
        navyblue: string;
        cloudbreak: string;
        drwhite: string;
    }

    interface Palette {
        accent: {
            purple: SimplePaletteColorOptions;
            blue: SimplePaletteColorOptions;
        };

        gradient: {
            voilet: string;
        };

        surface: {
            navyblue: string;
        };
    }

    interface PaletteOptions {
        accent: {
            purple: PaletteColorOptions;
            blue: PaletteColorOptions;
        };

        gradient: {
            voilet: string;
        };

        surface: {
            navyblue: string;
        };
    }
}
