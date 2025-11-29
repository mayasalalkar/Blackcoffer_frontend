import React, { useState, useEffect, useCallback } from 'react';
import { Box, Grid, Container, Typography, CircularProgress, AppBar, Toolbar, IconButton, Drawer, useMediaQuery, useTheme } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import FilterPanel from './FilterPanel';
import StatsCards from './StatsCards';
import IntensityChart from './charts/IntensityChart';
import SectorChart from './charts/SectorChart';
import RegionChart from './charts/RegionChart';
import TopicChart from './charts/TopicChart';
import LikelihoodRelevanceChart from './charts/LikelihoodRelevanceChart';
import { fetchAnalyticsData, fetchStats } from '../services/api';

const drawerWidth = 280;

const Dashboard = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [mobileOpen, setMobileOpen] = useState(false);

    const [data, setData] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({});

    const loadData = useCallback(async () => {
        setLoading(true);
        try {
            const [dataResponse, statsResponse] = await Promise.all([
                fetchAnalyticsData(filters),
                fetchStats() // Stats might need to be filtered too? The requirement says "Stats cards showing key metrics". Usually these update with filters.
                // But my backend getStats doesn't take filters currently. 
                // For now, let's keep stats global or update backend to accept filters for stats.
                // Given the prompt "Filters should work together... and update all charts dynamically", stats usually update too.
                // I'll stick to global stats for now as per my backend implementation, or I can calculate stats on frontend from filtered data.
                // Calculating on frontend from filtered data is easier for now since I fetch all matching data.
            ]);

            if (dataResponse.success) {
                setData(dataResponse.data);

                // Calculate stats from filtered data for the cards to be dynamic
                const filteredStats = {
                    totalRecords: dataResponse.data.length,
                    avgIntensity: dataResponse.data.reduce((acc, curr) => acc + curr.intensity, 0) / (dataResponse.data.length || 1),
                    avgLikelihood: dataResponse.data.reduce((acc, curr) => acc + curr.likelihood, 0) / (dataResponse.data.length || 1),
                    avgRelevance: dataResponse.data.reduce((acc, curr) => acc + curr.relevance, 0) / (dataResponse.data.length || 1),
                    uniqueSectors: new Set(dataResponse.data.map(d => d.sector)).size,
                    uniqueTopics: new Set(dataResponse.data.map(d => d.topic)).size,
                    uniqueCountries: new Set(dataResponse.data.map(d => d.country)).size,
                    yearRange: statsResponse.stats.yearRange // Keep global range
                };
                setStats(filteredStats);
            }
        } catch (error) {
            console.error("Error loading dashboard data", error);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
    };

    const handleResetFilters = () => {
        setFilters({});
    };

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f5f5f5' }}>
            <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
                <Toolbar>
                    <IconButton
                        color="inherit"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ mr: 2, display: { md: 'none' } }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography variant="h6" noWrap component="div">
                        Analytics Dashboard
                    </Typography>
                </Toolbar>
            </AppBar>

            <Box
                component="nav"
                sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
            >
                <Drawer
                    variant={isMobile ? "temporary" : "permanent"}
                    open={isMobile ? mobileOpen : true}
                    onClose={handleDrawerToggle}
                    ModalProps={{ keepMounted: true }}
                    sx={{
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, top: { md: 64 }, height: { md: 'calc(100% - 64px)' } },
                    }}
                >
                    <FilterPanel filters={filters} onFilterChange={handleFilterChange} onReset={handleResetFilters} />
                </Drawer>
            </Box>

            <Box
                component="main"
                sx={{ flexGrow: 1, p: 3, width: { md: `calc(100% - ${drawerWidth}px)` }, mt: 8 }}
            >
                {loading ? (
                    <Box display="flex" justifyContent="center" alignItems="center" height="50vh">
                        <CircularProgress />
                    </Box>
                ) : (
                    <Container maxWidth="xl">
                        <StatsCards stats={stats} />

                        <Grid container spacing={3}>
                            <Grid item xs={12} lg={12}>
                                <IntensityChart data={data} />
                            </Grid>
                            <Grid item xs={12} lg={6}>
                                <SectorChart data={data} />
                            </Grid>
                            <Grid item xs={12} lg={6}>
                                <RegionChart data={data} />
                            </Grid>
                            <Grid item xs={12} lg={12}>
                                <TopicChart data={data} />
                            </Grid>
                            <Grid item xs={12}>
                                <LikelihoodRelevanceChart data={data} />
                            </Grid>
                        </Grid>
                    </Container>
                )}
            </Box>
        </Box>
    );
};

export default Dashboard;
