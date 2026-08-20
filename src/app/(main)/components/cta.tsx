import { Box, Button, Container, Stack, Typography } from '@mui/material';

function CTA() {
    return (
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
            <Container maxWidth='lg'>
                <Box
                    sx={{
                        px: 2,
                        py: { xs: 5, md: 10 },
                        borderRadius: 3,
                        background: theme => theme.palette.gradient.voilet,
                    }}>
                    <Stack spacing={3} sx={{ justifyContent: 'center', alignItems: 'center' }}>
                        <Typography
                            variant='h1'
                            sx={{
                                fontSize: { xs: '28px', sm: '36px', md: '48px' },
                                fontWeight: 700,
                                wordSpacing: 2,
                                lineHeight: 1.3,
                                letterSpacing: 0.4,
                                textAlign: 'center',
                                maxWidth: 650,
                                color: 'common.white',
                            }}>
                            Ready to simplify the way your team works?
                        </Typography>

                        <Typography
                            variant='body2'
                            sx={{
                                color: 'accent.purple.light',
                            }}>
                            See what NexaFlow can do for your organization.
                        </Typography>
                    </Stack>
                    <Stack sx={{ justifyContent: 'center', alignItems: 'center', mt: 6 }}>
                        <Button
                            variant='contained'
                            color='secondary'
                            sx={{
                                width: '100%',
                                maxWidth: 240,
                                borderRadius: 4,
                                px: 4,
                                py: 2,
                            }}>
                            Book a Demo
                        </Button>
                    </Stack>
                </Box>
            </Container>
        </Box>
    );
}

export default CTA;
