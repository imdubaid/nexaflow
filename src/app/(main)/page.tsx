'use client';

import Box from '@mui/material/Box';
import Hero from './components/hero';
import Features from './components/features';
import Trust from './components/trust';
import ProblemValue from './components/problem-value';
import Testimonial from './components/testimonial';
import CTA from './components/cta';

// Loading component

export default function Home() {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                backgroundColor: 'background.default',
            }}>
            <Hero />
            <Trust />
            <ProblemValue />
            <Features />
            <Testimonial />
            <CTA />
        </Box>
    );
}
