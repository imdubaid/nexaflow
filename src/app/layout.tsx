import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { PropsWithChildren } from 'react';
import ClientLayout from './client-layout';
import './globals.css';

const inter = Inter({
    subsets: ['latin'],
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'NexaFlow - AI-Powered Operations Platform',
    description: 'Turn complex work into simple growth with NexaFlow',
};

export default async function RootLayout({ children }: PropsWithChildren) {
    return (
        <html lang='en'>
            <body className={inter.className}>
                <ClientLayout>{children}</ClientLayout>
            </body>
        </html>
    );
}
