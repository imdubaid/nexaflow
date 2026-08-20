import { Box, Typography, Button, Stack, Container, alpha } from '@mui/material';
import MockDashboard from './svg/mock-dashboard';
import theme from '@/theme';

export default function Hero() {
    return (
        <Box
            sx={{
                position: 'relative',
                overflow: 'hidden',
                py: { xs: 6, md: 10, lg: 14 },
                px: { xs: 2, sm: 3, md: 0 },
                background: theme => theme.palette.gradient.voilet,
                minHeight: { xs: 'auto', md: 'calc(100vh - 72px)' },
                display: 'flex',
                alignItems: 'center',
                color: 'common.white',
            }}>
            {/* Purple circle */}
            <Box
                sx={{
                    position: 'absolute',
                    width: { xs: 260, md: 460 },
                    height: { xs: 260, md: 460 },
                    top: -100,
                    right: -40,
                    borderRadius: '50%',
                    bgcolor: alpha(theme.palette.accent.purple.main, 0.12),
                    pointerEvents: 'none',
                }}
            />

            {/* Blue circle */}
            <Box
                sx={{
                    position: 'absolute',
                    width: { xs: 300, md: 600 },
                    height: { xs: 300, md: 600 },
                    bottom: -160,
                    left: -120,
                    borderRadius: '50%',
                    bgcolor: alpha(theme.palette.accent.blue.main, 0.08),
                    pointerEvents: 'none',
                }}
            />

            <Container maxWidth='lg'>
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
                        gap: { xs: 2, lg: 6 },
                        alignItems: 'center',
                    }}>
                    {/* Left Content */}
                    <Stack spacing={{ xs: 3, md: 5 }} sx={{ maxWidth: { xs: '100%', lg: '580px' } }}>
                        <Typography
                            variant='body2'
                            sx={{
                                color: 'accent.purple.light',
                                fontWeight: 600,
                                letterSpacing: '0.5px',
                            }}>
                            AI-POWERED OPERATIONS PLATFORM
                        </Typography>

                        <Typography
                            variant='h1'
                            sx={{
                                fontSize: { xs: '36px', sm: '44px', md: '52px', lg: '58px' },
                                fontWeight: 700,
                                letterSpacing: '-0.02em',
                            }}>
                            Turn complex work into simple growth
                        </Typography>

                        <Typography
                            variant='body1'
                            sx={{
                                color: 'accent.purple.light',
                                maxWidth: '480px',
                            }}>
                            NexaFlow connects your teams, data and workflows so your business can move faster with less effort.
                        </Typography>

                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: { xs: 4, md: 0 } }}>
                            <Button
                                variant='contained'
                                color='secondary'
                                sx={{
                                    px: { xs: 3, md: 4 },
                                    py: { xs: 0.4, md: 1 },
                                }}>
                                Start Free
                            </Button>
                            <Button
                                variant='outlined'
                                color='secondary'
                                sx={{
                                    px: { xs: 3, md: 4 },
                                    py: { xs: 0.4, md: 1 },
                                }}>
                                See How It Works
                            </Button>
                        </Stack>
                    </Stack>

                    {/* Right Illustration */}
                    <Box
                        sx={{
                            position: 'relative',
                            display: { xs: 'none', lg: 'flex' },
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: '480px',
                        }}>
                        <MockDashboard />
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}
