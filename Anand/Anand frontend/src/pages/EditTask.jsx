import React, { useEffect, useState } from 'react';
import { Typography, Box, CircularProgress, Alert } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import api from '../api/api';

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  useEffect(() => {
    async function fetchTask() {
      try {
        const res = await api.get(`/tasks/${id}`);
        setTask(res.data);
      } catch {
        setError('Failed to load task');
      } finally {
        setLoading(false);
      }
    }
    fetchTask();
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      await api.put(`/tasks/${id}`, data);
      navigate('/');
    } catch {
      alert("Failed to update task");
    }
  };

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Edit Task</Typography>
      <TaskForm initial={task} onSubmit={handleSubmit} submitLabel="Update Task" />
    </Box>
  );
}