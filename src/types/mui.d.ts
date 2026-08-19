import '@mui/material/styles';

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
}
