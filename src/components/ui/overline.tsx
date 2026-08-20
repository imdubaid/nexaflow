import { SxProps, Typography } from '@mui/material';
import { PropsWithChildren } from 'react';

type OverlineProps = PropsWithChildren & {
    sx?: SxProps;
};

function Overline({ children, sx }: OverlineProps) {
    return (
        <Typography variant='body2' sx={{ fontSize: 15, textTransform: 'uppercase', color: 'accent.purple.dark', fontWeight: 700, ...sx }}>
            {children}
        </Typography>
    );
}

export default Overline;
