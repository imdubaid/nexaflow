'use client';

import { useState } from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemText,
    useMediaQuery,
    useTheme,
    alpha,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const navItems = [
    { label: 'Platform', href: '#platform' },
    { label: 'Solutions', href: '#solutions' },
    { label: 'Resources', href: '#resources' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Company', href: '#company' },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('xm'));

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const drawer = (
        <Box
            sx={{
                width: 280,
                height: '100%',
                bgcolor: '#0A0E1A',
                p: 3,
            }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant='h6' sx={{ color: '#FFFFFF', fontWeight: 700 }}>
                    NEXAFLOW
                </Typography>
                <IconButton onClick={handleDrawerToggle} sx={{ color: '#FFFFFF' }}>
                    <CloseIcon />
                </IconButton>
            </Box>
            <List>
                {navItems.map(item => (
                    <ListItem
                        key={item.label}
                        component='a'
                        href={item.href}
                        sx={{
                            py: 1.5,
                            color: '#FFFFFF',
                            '&:hover': { color: '#4F8FFF' },
                        }}>
                        <ListItemText primary={item.label} />
                    </ListItem>
                ))}
            </List>
            <Button
                variant='contained'
                fullWidth
                sx={{
                    mt: 3,
                    bgcolor: '#4F8FFF',
                    '&:hover': { bgcolor: '#2A6FD6' },
                    borderRadius: 2,
                    py: 1.5,
                }}>
                Book a Demo
            </Button>
        </Box>
    );

    return (
        <>
            <AppBar
                position='sticky'
                elevation={0}
                sx={{
                    bgcolor: alpha(theme.palette.common.white, 0.95),
                    backdropFilter: 'blur(12px)',
                    borderBottom: `1px solid ${alpha(theme.palette.common.white, 0.05)}`,
                }}>
                <Toolbar
                    sx={{
                        width: theme => `min(98%, ${theme.breakpoints.values.lg}px)`,
                        mx: 'auto',
                        height: { xs: 64, md: 72 },
                        justifyContent: 'space-between',
                    }}>
                    <Typography
                        variant='h6'
                        sx={{
                            fontWeight: 700,
                            color: '#0A0E1A',
                            letterSpacing: '-0.5px',
                            fontSize: { xs: '18px', md: '20px' },
                        }}>
                        NEXAFLOW
                    </Typography>

                    {!isMobile && (
                        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                            {navItems.map(item => (
                                <Button
                                    key={item.label}
                                    href={item.href}
                                    sx={{
                                        color: '#4B5563',
                                        fontSize: '14px',
                                        fontWeight: 500,
                                        '&:hover': {
                                            color: '#0A0E1A',
                                            bgcolor: 'transparent',
                                        },
                                    }}>
                                    {item.label}
                                </Button>
                            ))}
                            <Button
                                variant='contained'
                                sx={{
                                    bgcolor: '#0A0E1A',
                                    '&:hover': { bgcolor: '#1A1A3E' },
                                    borderRadius: 2,
                                    px: 4,
                                    py: 1,
                                    fontSize: '14px',
                                }}>
                                Book a Demo
                            </Button>
                        </Box>
                    )}

                    {isMobile && (
                        <IconButton color='inherit' aria-label='open drawer' edge='start' onClick={handleDrawerToggle} sx={{ color: '#0A0E1A' }}>
                            <MenuIcon />
                        </IconButton>
                    )}
                </Toolbar>
            </AppBar>

            <Drawer
                variant='temporary'
                anchor='right'
                open={mobileOpen}
                onClose={handleDrawerToggle}
                ModalProps={{
                    keepMounted: true,
                }}
                sx={{
                    display: { xs: 'block', md: 'none' },
                    '& .MuiDrawer-paper': {
                        boxSizing: 'border-box',
                        width: 280,
                        bgcolor: '#0A0E1A',
                    },
                }}>
                {drawer}
            </Drawer>
        </>
    );
}
