'use client';

import { Box, Typography, Button, Stack, Chip, Container } from '@mui/material';

export default function Hero() {
    return (
        <Box
            sx={{
                position: 'relative',
                overflow: 'hidden',
                py: { xs: 6, md: 10, lg: 14 },
                px: { xs: 2, sm: 3, md: 0 },
                background: 'linear-gradient(180deg, #F0F4FF 0%, #FFFFFF 50%, #FFFFFF 100%)',
                minHeight: { xs: 'auto', md: '90vh' },
                display: 'flex',
                alignItems: 'center',
            }}>
            <Container maxWidth='lg'>
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
                        gap: { xs: 4, lg: 6 },
                        alignItems: 'center',
                    }}>
                    {/* Left Content */}
                    <Box sx={{ maxWidth: { xs: '100%', lg: '580px' } }}>
                        <Chip
                            label='AI-POWERED OPERATIONS PLATFORM'
                            sx={{
                                mb: 3,
                                bgcolor: 'rgba(79, 143, 255, 0.1)',
                                color: '#4F8FFF',
                                fontWeight: 600,
                                fontSize: '12px',
                                letterSpacing: '0.5px',
                                borderRadius: 1,
                                px: 2,
                                py: 0.5,
                            }}
                        />

                        <Typography
                            variant='h1'
                            sx={{
                                fontSize: { xs: '36px', sm: '44px', md: '52px', lg: '56px' },
                                fontWeight: 700,
                                lineHeight: 1.1,
                                letterSpacing: '-0.02em',
                                color: '#0A0E1A',
                                mb: 3,
                            }}>
                            Turn complex work into simple growth
                        </Typography>

                        <Typography
                            variant='body1'
                            sx={{
                                fontSize: { xs: '16px', md: '18px' },
                                color: '#6B7280',
                                lineHeight: 1.6,
                                mb: 4,
                                maxWidth: '480px',
                            }}>
                            NexaFlow connects your teams, data and workflows so your business can move faster with less effort.
                        </Typography>

                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: { xs: 4, md: 0 } }}>
                            <Button
                                variant='contained'
                                size='large'
                                sx={{
                                    bgcolor: '#0A0E1A',
                                    '&:hover': { bgcolor: '#1A1A3E' },
                                    borderRadius: 2,
                                    px: { xs: 3, md: 4 },
                                    py: { xs: 1.5, md: 1.8 },
                                    fontSize: { xs: '14px', md: '16px' },
                                }}>
                                Start Free
                            </Button>
                            <Button
                                variant='outlined'
                                size='large'
                                sx={{
                                    borderColor: '#D1D5DB',
                                    color: '#1A1A2E',
                                    '&:hover': {
                                        borderColor: '#0A0E1A',
                                        bgcolor: 'rgba(10,14,26,0.05)',
                                    },
                                    borderRadius: 2,
                                    px: { xs: 3, md: 4 },
                                    py: { xs: 1.5, md: 1.8 },
                                    fontSize: { xs: '14px', md: '16px' },
                                }}>
                                See How It Works
                            </Button>
                        </Stack>
                    </Box>

                    {/* Right Illustration */}
                    <Box
                        sx={{
                            position: 'relative',
                            display: { xs: 'none', lg: 'block' },
                            height: '480px',
                        }}>
                        <Box
                            sx={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '100%',
                                height: '100%',
                                background: 'radial-gradient(circle at 50% 50%, rgba(79,143,255,0.1) 0%, transparent 70%)',
                                borderRadius: '50%',
                            }}
                        />

                        {/* Dashboard Illustration Placeholder */}
                        <Box
                            sx={{
                                position: 'relative',
                                width: '100%',
                                height: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}>
                            <Box
                                sx={{
                                    width: '400px',
                                    height: '300px',
                                    bgcolor: '#FFFFFF',
                                    borderRadius: 4,
                                    boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
                                    p: 4,
                                    border: '1px solid rgba(0,0,0,0.06)',
                                }}>
                                <Box sx={{ display: 'flex', gap: 1.5, mb: 3 }}>
                                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#FF6B6B' }} />
                                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#FFD93D' }} />
                                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#6BCB77' }} />
                                </Box>
                                <Box sx={{ display: 'flex', gap: 3, mb: 3 }}>
                                    <Box sx={{ flex: 1 }}>
                                        <Box sx={{ bgcolor: '#F3F4F6', height: 4, borderRadius: 2, mb: 1.5, width: '60%' }} />
                                        <Box sx={{ bgcolor: '#E5E7EB', height: 4, borderRadius: 2, mb: 1.5, width: '80%' }} />
                                        <Box sx={{ bgcolor: '#E5E7EB', height: 4, borderRadius: 2, width: '70%' }} />
                                    </Box>
                                    <Box sx={{ flex: 1 }}>
                                        <Box sx={{ bgcolor: '#F3F4F6', height: 4, borderRadius: 2, mb: 1.5, width: '40%' }} />
                                        <Box sx={{ bgcolor: '#E5E7EB', height: 4, borderRadius: 2, mb: 1.5, width: '90%' }} />
                                        <Box sx={{ bgcolor: '#E5E7EB', height: 4, borderRadius: 2, width: '50%' }} />
                                    </Box>
                                </Box>
                                <Box
                                    sx={{
                                        bgcolor: '#4F8FFF',
                                        height: 8,
                                        borderRadius: 2,
                                        width: '70%',
                                        mb: 2,
                                    }}
                                />
                                <Box sx={{ display: 'flex', gap: 2 }}>
                                    <Box
                                        sx={{
                                            flex: 1,
                                            bgcolor: '#F3F4F6',
                                            height: 60,
                                            borderRadius: 2,
                                            p: 1.5,
                                        }}>
                                        <Box sx={{ bgcolor: '#E5E7EB', height: 4, borderRadius: 2, mb: 1, width: '60%' }} />
                                        <Box sx={{ bgcolor: '#E5E7EB', height: 4, borderRadius: 2, width: '40%' }} />
                                    </Box>
                                    <Box
                                        sx={{
                                            flex: 1,
                                            bgcolor: '#F3F4F6',
                                            height: 60,
                                            borderRadius: 2,
                                            p: 1.5,
                                        }}>
                                        <Box sx={{ bgcolor: '#E5E7EB', height: 4, borderRadius: 2, mb: 1, width: '50%' }} />
                                        <Box sx={{ bgcolor: '#E5E7EB', height: 4, borderRadius: 2, width: '60%' }} />
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}
