import React, { useState, useEffect } from 'react';
import { Box, TextField, Button, Grid, MenuItem } from '@mui/material';

export default function TaskForm({ initial = {}, onSubmit, submitLabel = "Save" }) {
  const [form, setForm] = useState({ title: "", description: "", status: "Pending" });

  useEffect(() => {
    if (initial && Object.keys(initial).length)
      setForm({
        title: initial.title || "",
        description: initial.description || "",
        status: initial.status || "Pending"
      });
  }, [initial]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit(form);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            label="Title"
            name="title"
            value={form.title}
            onChange={handleChange}
            required fullWidth
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Description"
            name="description"
            value={form.description}
            onChange={handleChange}
            fullWidth multiline rows={3}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            select label="Status" name="status"
            value={form.status} onChange={handleChange} fullWidth
          >
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Completed">Completed</MenuItem>
          </TextField>
        </Grid>
        <Grid item xs={12}>
          <Button type="submit" variant="contained">{submitLabel}</Button>
        </Grid>
      </Grid>
    </Box>
  );
}
