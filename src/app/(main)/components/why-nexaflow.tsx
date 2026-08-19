'use client';

import Overline from '@/components/ui/overline';
import { colors } from '@/theme/colors';
import { Box, Container, Typography, Grid, Stack } from '@mui/material';

const features = [
    {
        number: '01',
        title: 'Connect your tools',
        description: 'Integrate the systems your team already uses without rebuilding your technology stack.',
    },
    {
        number: '02',
        title: 'Automate repetitive work',
        description: 'Replace manual hands off with reliable workflows and intelligent decision support.',
    },
    {
        number: '03',
        title: 'Measure what matters',
        description: 'See performance, bottlenecks and opportunities from a single operational view.',
    },
];

const color = colors.pages.home;

export default function WhyNexaflow() {
    return (
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: color.background.lotion }}>
            <Container maxWidth='lg'>
                <Stack spacing={2.5} sx={{ mb: 6 }}>
                    <Overline>Why Nexaflow</Overline>

                    <Typography
                        variant='h1'
                        sx={{
                            fontSize: { xs: '28px', sm: '34px', md: '40px' },
                            fontWeight: 700,
                            color: 'text.primary',
                        }}>
                        One platform. Less operational friction.
                    </Typography>

                    <Typography
                        variant='body1'
                        sx={{
                            fontSize: { xs: '16px', md: '18px' },
                            color: 'text.secondary',
                        }}>
                        Bring fragmented workflows into one intelligent operating layer.
                    </Typography>
                </Stack>

                <Grid container spacing={{ xs: 4, md: 6 }}>
                    {features.map((feature, index) => (
                        <Grid size={{ xs: 12, md: 4 }} key={index}>
                            <Box
                                sx={{
                                    p: { xs: 4, md: 5 },
                                    borderRadius: 1,
                                    bgcolor: '#FFFFFF',
                                    border: '1px solid rgba(0,0,0,0.04)',
                                    height: '100%',
                                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                    boxShadow: '0 12px 40px rgba(0,0,0,0.08)',

                                    '&:hover': {
                                        transform: 'translateY(-8px)',
                                    },
                                }}>
                                <Typography
                                    sx={{
                                        fontSize: 32,
                                        color: colors.accent.purple,
                                        mb: 2,
                                    }}>
                                    {feature.number}
                                </Typography>
                                <Typography
                                    variant='h4'
                                    sx={{
                                        fontSize: { xs: '18px', md: '20px' },
                                        fontWeight: 600,
                                        color: '#0A0E1A',
                                        mb: 2,
                                    }}>
                                    {feature.title}
                                </Typography>
                                <Typography
                                    variant='body2'
                                    sx={{
                                        color: '#6B7280',
                                        lineHeight: 1.6,
                                    }}>
                                    {feature.description}
                                </Typography>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
}
