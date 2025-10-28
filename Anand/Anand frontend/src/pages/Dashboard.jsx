import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, CircularProgress, Alert, Snackbar } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import TaskList from '../components/TaskList';
import ConfirmDialog from '../components/ConfirmDialog';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const navigate = useNavigate();

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      setError('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleEdit = (task) => navigate(`/edit/${task._id}`);
  const handleDelete = (task) => setDeleteTarget(task);

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/tasks/${deleteTarget._id}`);
      setTasks(prev => prev.filter(t => t._id !== deleteTarget._id));
      setSnackbar({ open: true, message: "Deleted successfully", severity: "success" });
    } catch (err) {
      setSnackbar({ open: true, message: "Delete failed", severity: "error" });
    } finally {
      setDeleteTarget(null);
    }
  };

  const handleToggleStatus = async (task) => {
    try {
      const updated = { ...task, status: task.status === "Completed" ? "Pending" : "Completed" };
      const res = await api.put(`/tasks/${task._id}`, updated);
      setTasks(prev => prev.map(t => t._id === task._id ? res.data : t));
    } catch (err) {
      setSnackbar({ open: true, message: "Update failed", severity: "error" });
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>Tasks</Typography>
      {loading ? (
        <Paper sx={{ p: 4, textAlign: "center" }}><CircularProgress /></Paper>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : (
        <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} onToggleStatus={handleToggleStatus} />
      )}
      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Task"
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      >
        {deleteTarget && `Are you sure you want to delete "${deleteTarget.title}"?`}
      </ConfirmDialog>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar(s => ({ ...s, open: false }))}
      >
        <Alert severity={snackbar.severity} sx={{ width: "100%" }}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
}
