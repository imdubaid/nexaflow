'use client';

import { Box, Container, Typography, Grid, Card } from '@mui/material';

const metrics = [
    { label: 'Active workflows', value: '128', change: '+12%' },
    { label: 'Time saved', value: '42%', change: '+8%' },
    { label: 'Tasks automated', value: '3.8k', change: '+24%' },
];

export default function OperationsDashboard() {
    return (
        <Box sx={{ py: { xs: 4, md: 6 }, bgcolor: '#F8F9FC' }}>
            <Container maxWidth='lg'>
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        justifyContent: 'space-between',
                        alignItems: { xs: 'flex-start', sm: 'center' },
                        mb: 4,
                    }}>
                    <Typography
                        variant='h2'
                        sx={{
                            fontSize: { xs: '20px', sm: '24px', md: '28px' },
                            fontWeight: 600,
                            color: '#0A0E1A',
                        }}>
                        Operations Overview
                    </Typography>
                    <Typography
                        variant='body2'
                        sx={{
                            color: '#6B7280',
                            fontSize: { xs: '14px', md: '16px' },
                            mt: { xs: 1, sm: 0 },
                        }}>
                        Monday, August 17
                    </Typography>
                </Box>

                <Grid container spacing={3}>
                    {metrics.map((metric, index) => (
                        <Grid size={{ xs: 12, sm: 4 }} key={index}>
                            <Card
                                sx={{
                                    p: { xs: 3, md: 4 },
                                    borderRadius: 3,
                                    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                                    border: '1px solid rgba(0,0,0,0.04)',
                                    bgcolor: '#FFFFFF',
                                    height: '100%',
                                    transition: 'transform 0.2s ease',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                        boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
                                    },
                                }}>
                                <Typography
                                    variant='caption'
                                    sx={{
                                        color: '#6B7280',
                                        fontSize: { xs: '12px', md: '14px' },
                                        display: 'block',
                                        mb: 1,
                                    }}>
                                    {metric.label}
                                </Typography>
                                <Typography
                                    variant='h3'
                                    sx={{
                                        fontSize: { xs: '28px', md: '36px' },
                                        fontWeight: 700,
                                        color: '#0A0E1A',
                                    }}>
                                    {metric.value}
                                </Typography>
                                <Typography
                                    variant='caption'
                                    sx={{
                                        color: '#10B981',
                                        fontSize: { xs: '12px', md: '14px' },
                                        display: 'block',
                                        mt: 1,
                                    }}>
                                    {metric.change} from last week
                                </Typography>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {/* Weekly Activity Chart */}
                <Box sx={{ mt: 4 }}>
                    <Card
                        sx={{
                            p: { xs: 3, md: 4 },
                            borderRadius: 3,
                            boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                            border: '1px solid rgba(0,0,0,0.04)',
                        }}>
                        <Typography variant='h4' sx={{ fontSize: { xs: '16px', md: '18px' }, mb: 3, fontWeight: 600 }}>
                            Weekly activity
                        </Typography>
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'flex-end',
                                gap: { xs: 1.5, sm: 2, md: 3 },
                                height: 120,
                                pt: 2,
                            }}>
                            {[65, 78, 55, 92, 70, 85, 60].map((height, i) => (
                                <Box
                                    key={i}
                                    sx={{
                                        flex: 1,
                                        height: `${height}%`,
                                        bgcolor: i === 3 ? '#4F8FFF' : '#E5E7EB',
                                        borderRadius: 1,
                                        transition: 'height 0.3s ease',
                                        '&:hover': {
                                            bgcolor: '#4F8FFF',
                                            opacity: 0.8,
                                        },
                                    }}
                                />
                            ))}
                        </Box>
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                mt: 2,
                                color: '#9CA3AF',
                                fontSize: '12px',
                            }}>
                            <span>Mon</span>
                            <span>Tue</span>
                            <span>Wed</span>
                            <span>Thu</span>
                            <span>Fri</span>
                            <span>Sat</span>
                            <span>Sun</span>
                        </Box>
                    </Card>
                </Box>
            </Container>
        </Box>
    );
}
