'use client';

import Box from '@mui/material/Box';
import Hero from './components/hero';
import Features from './components/features';
import Operations from './components/operation';
import TrustedBy from './components/trusted-by';
import WhyNexaflow from './components/why-nexaflow';
import Customer from './components/customer';
import CTA from './components/cta';

// Loading component

export default function Home() {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                backgroundColor: '#FFFFFF',
            }}>
            <Hero />

            <TrustedBy />

            <WhyNexaflow />

            <Operations />

            <Features />

            <Customer />

            <CTA />
        </Box>
    );
}
