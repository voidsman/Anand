import React from 'react';
import { TableRow, TableCell, IconButton, Tooltip, Checkbox } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export default function TaskItem({ task, onEdit, onDelete, onToggleStatus }) {
  return (
    <TableRow hover>
      <TableCell>
        <Checkbox
          checked={task.status === "Completed"}
          onChange={() => onToggleStatus(task)}
        />
      </TableCell>
      <TableCell sx={task.status === "Completed" ? { textDecoration: "line-through", color: 'gray' } : {}}>
        {task.title}
      </TableCell>
      <TableCell>{task.description}</TableCell>
      <TableCell>{task.status}</TableCell>
      <TableCell>{new Date(task.createdAt).toLocaleString()}</TableCell>
      <TableCell align="right">
        <Tooltip title="Edit"><IconButton onClick={() => onEdit(task)}><EditIcon /></IconButton></Tooltip>
        <Tooltip title="Delete"><IconButton onClick={() => onDelete(task)}><DeleteIcon /></IconButton></Tooltip>
      </TableCell>
    </TableRow>
  );
}
