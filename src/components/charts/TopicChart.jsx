import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Paper, Typography, Box } from '@mui/material';

const TopicChart = ({ data }) => {
    const chartData = React.useMemo(() => {
        const grouped = {};
        data.forEach(item => {
            if (item.topic && item.topic !== "Unknown") {
                grouped[item.topic] = (grouped[item.topic] || 0) + 1;
            }
        });
        return Object.entries(grouped)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value)
            .slice(0, 15);
    }, [data]);

    return (
        <Paper elevation={2} sx={{ p: 2, height: 500, width: 500 }}>
            <Typography variant="h6" gutterBottom>Top 15 Topics</Typography>
            <Box height={440}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} interval={0} />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="value" fill="#8884d8" name="Frequency" />
                    </BarChart>
                </ResponsiveContainer>
            </Box>
        </Paper>
    );
};

export default TopicChart;
