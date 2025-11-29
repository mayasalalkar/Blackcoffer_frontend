import React from 'react';
import { Grid, Paper, Typography, Box } from '@mui/material';

const StatCard = ({ title, value, subtext }) => (
    <Paper elevation={2} sx={{ p: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
        <Typography variant="subtitle2" color="textSecondary">{title}</Typography>
        <Typography variant="h4" color="primary" sx={{ my: 1, fontWeight: 'bold' }}>{value}</Typography>
        {subtext && <Typography variant="caption" color="textSecondary">{subtext}</Typography>}
    </Paper>
);

const StatsCards = ({ stats }) => {
    if (!stats) return null;

    return (
        <Grid container spacing={2} mb={3}>
            <Grid item xs={12} sm={6} md={3}>
                <StatCard title="Total Records" value={stats.totalRecords} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <StatCard title="Avg Intensity" value={stats.avgIntensity.toFixed(2)} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <StatCard title="Avg Likelihood" value={stats.avgLikelihood.toFixed(2)} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <StatCard title="Avg Relevance" value={stats.avgRelevance.toFixed(2)} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <StatCard title="Unique Sectors" value={stats.uniqueSectors} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <StatCard title="Unique Topics" value={stats.uniqueTopics} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <StatCard title="Unique Countries" value={stats.uniqueCountries} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <StatCard
                    title="Year Range"
                    value={`${stats.yearRange?.start || 'N/A'} - ${stats.yearRange?.end || 'N/A'}`}
                />
            </Grid>
        </Grid>
    );
};

export default StatsCards;
