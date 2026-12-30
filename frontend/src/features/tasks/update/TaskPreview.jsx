import React, { useState } from 'react';
import useUpdateTaskStatus from './useUpdateTaskStatus'
import {
  Button,
  Typography,
  TextField,
  Stack
} from '@mui/material'
import AppCard from '../shared/components/AppCard'

export default function TaskPreview(){
  const [taskId, setTaskId] = useState('');
  const { isLoading, updateStatus } = 
    useUpdateTaskStatus(taskId);
  const handleUpdate = () => {
    updateStatus('InProgress');
  }
  return(
    <AppCard sx={{
      p: 3,
      borderRadius: 1,
    }}>
      <Stack spacing={4}>
        <Typography>Task Preview</Typography>
        <Stack spacing={2}>
          <TextField
            label="Task ID"
            value={taskId}
            onChange={({ target: { value } }) => setTaskId(value)}
          />
          <Button
            variant="contained"
            loading={isLoading}
            loadingPosition='end'
            onClick={handleUpdate}>
            Update Status
          </Button>
        </Stack>
      </Stack>
    </AppCard>
  )
}