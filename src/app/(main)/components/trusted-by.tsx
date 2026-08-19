'use client';

import { Box, Container, Typography, Stack, useTheme, useMediaQuery } from '@mui/material';

const logos = [
    { name: 'Vertex', color: '#0A0E1A' },
    { name: 'Northstar', color: '#4F8FFF' },
    { name: 'Axiom', color: '#6C3CE1' },
    { name: 'MOTION', color: '#00D4FF' },
    { name: 'LUMEN', color: '#FF6B6B' },
];

export default function TrustedBy() {
    return (
        <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#FFFFFF' }}>
            <Container maxWidth='lg'>
                <Typography
                    variant='caption'
                    sx={{
                        display: 'block',
                        textAlign: 'center',
                        color: 'text.secondary',
                        letterSpacing: '1px',
                        fontSize: 13,
                        mb: 4,
                    }}>
                    TRUSTED BY MODERN TEAMS
                </Typography>

                <Stack
                    direction='row'
                    spacing={{ xs: 3, sm: 4, md: 7, xm: 12, lg: 16 }}
                    useFlexGap
                    sx={{ flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' }}>
                    {logos.map(logo => (
                        <Typography
                            key={logo.name}
                            sx={{
                                fontSize: { xs: '20px', sm: '24px', md: '28px' },
                                fontWeight: 700,
                                textTransform: 'lowercase',
                                color: logo.color,
                                opacity: 0.6,
                                letterSpacing: '-0.5px',
                                transition: 'opacity 0.3s ease',
                                '&:hover': {
                                    opacity: 1,
                                },
                            }}>
                            {logo.name}
                        </Typography>
                    ))}
                </Stack>
            </Container>
        </Box>
    );
}
