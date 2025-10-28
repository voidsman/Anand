import React from 'react';
import { Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import api from '../api/api';

export default function AddTask() {
  const navigate = useNavigate();
  const handleSubmit = async (data) => {
    try {
      await api.post('/tasks', data);
      navigate('/');
    } catch (err) {
      alert("Failed to add task");
    }
  };
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Add Task</Typography>
      <TaskForm onSubmit={handleSubmit} submitLabel="Add Task" />
    </Box>
  );
}
