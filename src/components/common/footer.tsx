'use client';

import { Box, Container, Typography, Grid, Stack, Divider, useTheme, useMediaQuery } from '@mui/material';

const footerLinks = {
    Product: ['Platform', 'Solutions', 'Pricing'],
    Company: ['About', 'Careers', 'Contact'],
    Resources: ['Blog', 'Guides', 'Help Center'],
};

export default function Footer() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    return (
        <Box sx={{ bgcolor: '#0A0E1A', color: '#FFFFFF', pt: { xs: 6, md: 8 }, pb: 4 }}>
            <Container maxWidth='lg'>
                <Grid container spacing={{ xs: 4, md: 6 }}>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Typography
                            variant='h6'
                            sx={{
                                fontWeight: 700,
                                fontSize: { xs: '20px', md: '24px' },
                                mb: 2,
                                letterSpacing: '-0.5px',
                            }}>
                            NEXAFLOW
                        </Typography>
                        <Typography
                            variant='body2'
                            sx={{
                                color: 'rgba(255,255,255,0.6)',
                                maxWidth: '300px',
                                lineHeight: 1.6,
                            }}>
                            The operating layer for modern teams.
                        </Typography>
                    </Grid>

                    {Object.entries(footerLinks).map(([category, links]) => (
                        <Grid size={{ xs: 6, sm: 4, md: 2 }} key={category}>
                            <Typography
                                variant='caption'
                                sx={{
                                    color: 'rgba(255,255,255,0.4)',
                                    fontWeight: 600,
                                    letterSpacing: '1px',
                                    fontSize: { xs: '11px', md: '12px' },
                                    display: 'block',
                                    mb: 2,
                                }}>
                                {category.toUpperCase()}
                            </Typography>
                            <Stack spacing={1.5}>
                                {links.map(link => (
                                    <Typography
                                        key={link}
                                        component='a'
                                        href={`#${link.toLowerCase()}`}
                                        sx={{
                                            color: 'rgba(255,255,255,0.7)',
                                            fontSize: { xs: '14px', md: '15px' },
                                            textDecoration: 'none',
                                            transition: 'color 0.2s ease',
                                            '&:hover': {
                                                color: '#FFFFFF',
                                            },
                                        }}>
                                        {link}
                                    </Typography>
                                ))}
                            </Stack>
                        </Grid>
                    ))}
                </Grid>

                <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.1)' }} />

                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        justifyContent: 'space-between',
                        alignItems: { xs: 'flex-start', sm: 'center' },
                        gap: { xs: 2, sm: 0 },
                    }}>
                    <Typography
                        variant='caption'
                        sx={{
                            color: 'rgba(255,255,255,0.4)',
                            fontSize: { xs: '12px', md: '14px' },
                        }}>
                        © 2024 NexaFlow. Design exercise.
                    </Typography>
                    <Stack direction='row' spacing={3}>
                        <Typography
                            component='a'
                            href='#privacy'
                            sx={{
                                color: 'rgba(255,255,255,0.4)',
                                fontSize: { xs: '12px', md: '14px' },
                                textDecoration: 'none',
                                '&:hover': { color: 'rgba(255,255,255,0.7)' },
                            }}>
                            Privacy
                        </Typography>
                        <Typography
                            component='a'
                            href='#terms'
                            sx={{
                                color: 'rgba(255,255,255,0.4)',
                                fontSize: { xs: '12px', md: '14px' },
                                textDecoration: 'none',
                                '&:hover': { color: 'rgba(255,255,255,0.7)' },
                            }}>
                            Terms
                        </Typography>
                    </Stack>
                </Box>
            </Container>
        </Box>
    );
}
