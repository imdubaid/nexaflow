import { Box, Container, Typography, Grid, Card, Stack } from '@mui/material';
import Overline from '@/components/ui/overline';
import Workflow from './svg/workflow';
import React from 'react';
import Insights from './svg/insights';

const features = [
    {
        title: 'Workflow automation',
        description: 'Build repeatable workflows with agents, conditions and actions.',
        svgElement: Workflow,
    },
    {
        title: 'Intelligent insights',
        description: 'Turn operational data into clear actions with near-term dashboards.',
        svgElement: Insights,
    },
];

export default function Features() {
    return (
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.navyblue', color: 'common.white' }}>
            <Container maxWidth='lg'>
                <Stack spacing={2.5} sx={{ mb: 6 }}>
                    <Overline sx={{ color: 'accent.purple.main' }}>The Platform</Overline>

                    <Typography
                        variant='h1'
                        sx={{
                            fontSize: { xs: '28px', sm: '34px', md: '40px' },
                            fontWeight: 700,
                        }}>
                        Designed for teams that move fast.
                    </Typography>

                    <Typography
                        variant='body1'
                        sx={{
                            fontSize: { xs: '16px', md: '18px' },
                        }}>
                        Everything you need to orchestrate modern operations.
                    </Typography>
                </Stack>

                <Grid container spacing={4}>
                    {features.map((feature, index) => {
                        return (
                            <Grid size={{ xs: 12, md: 6 }} key={index}>
                                <Card
                                    sx={{
                                        bgcolor: 'surface.navyblue',
                                        p: { xs: 4, md: 5 },
                                        borderRadius: 1,
                                        backgroundImage: 'none',
                                        height: '100%',
                                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',

                                        '&:hover': {
                                            transform: 'translateY(-4px)',
                                        },
                                    }}>
                                    <Typography
                                        variant='h4'
                                        sx={{
                                            fontSize: 24,
                                            fontWeight: 700,
                                            color: 'white',
                                            mb: 2,
                                            maxWidth: 300,
                                        }}>
                                        {feature.title}
                                    </Typography>
                                    <Typography
                                        variant='body2'
                                        sx={{
                                            fontSize: 15,
                                            color: 'text.secondary',
                                            lineHeight: 1.6,
                                            maxWidth: 300,
                                        }}>
                                        {feature.description}
                                    </Typography>

                                    <Box
                                        sx={{
                                            mt: 3,
                                            width: '100%',
                                            height: { xs: 120, sm: 140 },
                                            borderRadius: 1,
                                            overflow: 'hidden',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                        }}>
                                        {React.createElement(feature.svgElement, {})}
                                    </Box>
                                </Card>
                            </Grid>
                        );
                    })}
                </Grid>
            </Container>
        </Box>
    );
}
