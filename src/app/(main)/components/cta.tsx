import Overline from '@/components/ui/overline';
import { colors } from '@/theme/colors';
import { Box, Button, Container, Stack, Typography } from '@mui/material';

const color = colors.pages.home;

function CTA() {
    return (
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: colors.base.white }}>
            <Container maxWidth='lg'>
                <Box
                    sx={{
                        px: 2,
                        py: { xs: 5, md: 10 },
                        borderRadius: 3,
                        background: 'linear-gradient(135deg, #191a36 0%, #322070 45%, #4d1f9c 70%, #8000e2 100%)',
                    }}>
                    <Stack spacing={4} sx={{ justifyContent: 'center', alignItems: 'center' }}>
                        <Typography
                            variant='h1'
                            sx={{
                                fontSize: { xs: '28px', sm: '36px', md: '48px' },
                                fontWeight: 700,
                                wordSpacing: 5,
                                lineHeight: 1.3,
                                letterSpacing: 0.5,
                                textAlign: 'center',
                                maxWidth: 650,
                                color: colors.base.white,
                            }}>
                            Ready to simplify the way your team works?
                        </Typography>

                        <Typography
                            variant='body2'
                            sx={{
                                opacity: 0.6,
                                color: colors.base.white,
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
                                borderRadius: 3,
                                px: 4,
                                py: 2,
                                fontSize: 16,
                                fontWeight: 700,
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
