import Overline from '@/components/ui/overline';
import { Box, Container, Stack, Typography } from '@mui/material';

function Testimonial() {
    return (
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.cloudbreak' }}>
            <Container maxWidth='lg'>
                <Stack spacing={4} sx={{ justifyContent: 'center', alignItems: 'center' }}>
                    <Overline>CUSTOMER STORY</Overline>

                    <Typography
                        variant='h1'
                        sx={{
                            fontSize: { xs: '24px', sm: '30px', md: '36px' },
                            fontWeight: 700,
                            lineHeight: 1.6,
                            textAlign: 'center',
                            maxWidth: 700,
                        }}>
                        “We reduced operational overhead and finally got one source of truth.”
                    </Typography>

                    <Stack spacing={2.5} sx={{ justifyContent: 'center', alignItems: 'center' }}>
                        <Typography
                            variant='body2'
                            sx={{
                                color: 'text.secondary',
                            }}>
                            Sarah Chen · COO, Northstar
                        </Typography>
                        <Typography
                            variant='h1'
                            sx={{
                                fontSize: 50,
                                color: 'accent.purple.dark',
                            }}>
                            41%
                        </Typography>
                        <Typography
                            variant='caption'
                            sx={{
                                color: 'text.secondary',
                            }}>
                            less time spent on manual processes
                        </Typography>
                    </Stack>
                </Stack>
            </Container>
        </Box>
    );
}

export default Testimonial;
