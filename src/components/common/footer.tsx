import theme from '@/theme';
import { Box, Container, Typography, Grid, Stack, Divider, alpha } from '@mui/material';

const footerLinks = {
    Product: ['Platform', 'Solutions', 'Pricing'],
    Company: ['About', 'Careers', 'Contact'],
    Resources: ['Blog', 'Guides', 'Help Center'],
};

export default function Footer() {
    return (
        <Box sx={{ bgcolor: 'primary.main', color: 'common.white', pt: { xs: 6, md: 8 }, pb: 4 }}>
            <Container maxWidth='lg'>
                <Grid container spacing={{ xs: 4, md: 6 }} sx={{ mb: 20 }}>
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
                                color: 'text.secondary',
                                maxWidth: '300px',
                                fontSize: 14,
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
                                    textTransform: 'capitalize',
                                    color: 'common.white',
                                    fontWeight: 600,
                                    letterSpacing: '0.5px',
                                    fontSize: 14,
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
                                            color: 'text.secondary',
                                            fontSize: 14,
                                            textDecoration: 'none',
                                            transition: 'color 0.2s ease',
                                            '&:hover': {
                                                color: 'common.white',
                                            },
                                        }}>
                                        {link}
                                    </Typography>
                                ))}
                            </Stack>
                        </Grid>
                    ))}
                </Grid>

                <Divider sx={{ my: 4, borderColor: alpha(theme.palette.common.white, 0.1) }} />

                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        justifyContent: 'space-between',
                        alignItems: { xs: 'flex-start', sm: 'center' },
                        gap: { xs: 2, sm: 0 },
                        mb: 10,
                    }}>
                    <Typography
                        variant='caption'
                        sx={{
                            color: alpha(theme.palette.common.white, 0.4),
                            fontSize: { xs: '12px', md: '14px' },
                        }}>
                        © 2024 NexaFlow. Design exercise.
                    </Typography>
                    <Stack direction='row' spacing={0.5}>
                        <Typography
                            component='a'
                            href='#privacy'
                            sx={{
                                color: alpha(theme.palette.common.white, 0.4),
                                fontSize: 12,
                                textDecoration: 'none',
                            }}>
                            Privacy
                        </Typography>

                        <Typography component={'span'} sx={{ fontSize: 12, color: alpha(theme.palette.common.white, 0.4) }}>
                            ·
                        </Typography>
                        <Typography
                            component='a'
                            href='#terms'
                            sx={{
                                color: alpha(theme.palette.common.white, 0.4),
                                fontSize: 12,
                                textDecoration: 'none',
                            }}>
                            Terms
                        </Typography>
                    </Stack>
                </Box>
            </Container>
        </Box>
    );
}
