'use client';

import React from 'react';

import ThemeProvider from '@/provider/theme';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import Navbar from '@/components/common/navbar';
import Footer from '@/components/common/footer';

function ClientLayout(props: { children: React.ReactNode }) {
    return (
        <AppRouterCacheProvider>
            <ThemeProvider>
                <Navbar />
                {props.children}
                <Footer />
            </ThemeProvider>
        </AppRouterCacheProvider>
    );
}

export default ClientLayout;
