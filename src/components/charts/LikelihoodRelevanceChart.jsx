import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ZAxis } from 'recharts';
import { Paper, Typography, Box } from '@mui/material';

const LikelihoodRelevanceChart = ({ data }) => {
    const chartData = React.useMemo(() => {
        return data.map(item => ({
            x: item.likelihood,
            y: item.relevance,
            z: item.intensity,
            name: item.topic
        })).filter(item => item.x && item.y);
    }, [data]);

    return (
        <Paper elevation={2} sx={{ p: 2, height: 400 }}>
            <Typography variant="h6" gutterBottom>Likelihood vs Relevance (Size = Intensity)</Typography>
            <Box height={340}>
                <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart>
                        <CartesianGrid />
                        <XAxis type="number" dataKey="x" name="Likelihood" unit="" />
                        <YAxis type="number" dataKey="y" name="Relevance" unit="" />
                        <ZAxis type="number" dataKey="z" range={[50, 400]} name="Intensity" />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                        <Legend />
                        <Scatter name="Topics" data={chartData} fill="#8884d8" />
                    </ScatterChart>
                </ResponsiveContainer>
            </Box>
        </Paper>
    );
};

export default LikelihoodRelevanceChart;
