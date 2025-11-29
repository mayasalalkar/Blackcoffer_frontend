import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Paper, Typography, Box } from '@mui/material';

const IntensityChart = ({ data }) => {
    // Process data to group by year and calculate average intensity
    const chartData = React.useMemo(() => {
        const grouped = {};
        data.forEach(item => {
            if (item.end_year || item.start_year) {
                const year = item.end_year || item.start_year;
                if (!grouped[year]) grouped[year] = { year, totalIntensity: 0, count: 0 };
                grouped[year].totalIntensity += item.intensity;
                grouped[year].count += 1;
            }
        });
        return Object.values(grouped)
            .map(g => ({ year: g.year, intensity: g.totalIntensity / g.count }))
            .sort((a, b) => a.year - b.year);
    }, [data]);

    return (
        <Paper elevation={2} sx={{ p: 2, height: 400 }}>
            <Typography variant="h6" gutterBottom>Intensity Trends Over Time</Typography>
            <Box height={340}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="intensity" stroke="#8884d8" activeDot={{ r: 8 }} />
                    </LineChart>
                </ResponsiveContainer>
            </Box>
        </Paper>
    );
};

export default IntensityChart;
