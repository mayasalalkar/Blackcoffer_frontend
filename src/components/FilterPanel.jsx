import React, { useState, useEffect } from 'react';
import {
    Box,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    TextField,
    Autocomplete,
    Button,
    Typography,
    Paper
} from '@mui/material';
import { fetchFilters } from '../services/api';

const FilterPanel = ({ filters, onFilterChange, onReset }) => {
    const [options, setOptions] = useState({
        end_year: [],
        topic: [],
        sector: [],
        region: [],
        pestle: [],
        source: [],
        country: []
    });

    useEffect(() => {
        const loadFilters = async () => {
            try {
                const data = await fetchFilters();
                if (data.success) {
                    setOptions(data.filters);
                }
            } catch (error) {
                console.error("Failed to load filters", error);
            }
        };
        loadFilters();
    }, []);

    const handleChange = (field, value) => {
        onFilterChange({ ...filters, [field]: value });
    };

    return (
        <Paper elevation={3} sx={{ p: 2, height: '100%', overflowY: 'auto' }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Filters</Typography>
                <Button variant="outlined" size="small" onClick={onReset}>Reset</Button>
            </Box>

            <Box display="flex" flexDirection="column" gap={2}>
                {/* End Year */}
                <FormControl fullWidth size="small">
                    <InputLabel>End Year</InputLabel>
                    <Select
                        value={filters.endYear || ''}
                        label="End Year"
                        onChange={(e) => handleChange('endYear', e.target.value)}
                    >
                        <MenuItem value=""><em>None</em></MenuItem>
                        {options.end_year.map((year) => (
                            <MenuItem key={year} value={year}>{year}</MenuItem>
                        ))}
                    </Select>
                </FormControl>

                {/* Topics */}
                <Autocomplete
                    multiple
                    options={options.topic}
                    value={filters.topic || []}
                    onChange={(_, newValue) => handleChange('topic', newValue)}
                    renderInput={(params) => <TextField {...params} label="Topics" size="small" />}
                />

                {/* Sector */}
                <Autocomplete
                    multiple
                    options={options.sector}
                    value={filters.sector || []}
                    onChange={(_, newValue) => handleChange('sector', newValue)}
                    renderInput={(params) => <TextField {...params} label="Sector" size="small" />}
                />

                {/* Region */}
                <Autocomplete
                    multiple
                    options={options.region}
                    value={filters.region || []}
                    onChange={(_, newValue) => handleChange('region', newValue)}
                    renderInput={(params) => <TextField {...params} label="Region" size="small" />}
                />

                {/* PESTLE */}
                <Autocomplete
                    multiple
                    options={options.pestle}
                    value={filters.pestle || []}
                    onChange={(_, newValue) => handleChange('pestle', newValue)}
                    renderInput={(params) => <TextField {...params} label="PESTLE" size="small" />}
                />

                {/* Source */}
                <Autocomplete
                    multiple
                    options={options.source}
                    value={filters.source || []}
                    onChange={(_, newValue) => handleChange('source', newValue)}
                    renderInput={(params) => <TextField {...params} label="Source" size="small" />}
                />

                {/* Country */}
                <Autocomplete
                    multiple
                    options={options.country}
                    value={filters.country || []}
                    onChange={(_, newValue) => handleChange('country', newValue)}
                    renderInput={(params) => <TextField {...params} label="Country" size="small" />}
                />
            </Box>
        </Paper>
    );
};

export default FilterPanel;
