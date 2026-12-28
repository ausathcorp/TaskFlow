import useUpdateTaskForm from './useUpdateTaskForm'
import AppCard from '../shared/components/AppCard'
import { Controller } from 'react-hook-form'
import { DatePicker } from '@mui/x-date-pickers'
import dayjs from 'dayjs'
import { useState } from 'react'
import {
  TextField,
  Typography,
  Button,
  Stack,
  MenuItem
} from '@mui/material'

export default function UpdateTaskCard(){
  const [taskId, setTaskId] = useState('');
  const {
    isLoading,
    register,
    errors,
    control,
    handleSubmit,
    onSubmit
  } = useUpdateTaskForm(taskId);
  return(
    <AppCard
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        p: 3,
        borderRadius: 1
      }}>
      <Stack spacing={4}>
        <Typography variant="h6">Update Task</Typography>
        <Stack spacing={2}>
          <TextField 
            label="Task ID"
            value={taskId}
            onChange={(event) => setTaskId(event.target.value)}
          />
          <TextField 
            label="Title"
            error={!!errors.title}
            helperText={errors.title?.message}
            {...register('title', { required: 'Title is required' })}
          />
          <TextField 
            label="Description"
            multiline
            rows={3}
            error={!!errors.description}
            helperText={errors.description?.message}
            {...register('description', { required: 'Description is required' })}
          />
          <TextField 
            label="Employee ID"
            error={!!errors.assignedTo}
            helperText={errors.assignedTo?.message}
            {...register('assignedTo', { required: 'Employee ID is required' })}
          />
          <Controller 
            name="priority"
            control={control}
            rules={{ required: 'Priority is required' }}
            render={({ field, fieldState }) => (
              <TextField 
                label="Priority"
                select
                value={field.value}
                onChange={(value) => field.onChange(value)}
                error={!!field.error}
                helperText={fieldState.error?.message}
              >
                <MenuItem value='Low'>Low</MenuItem>
                <MenuItem value='Medium'>Medium</MenuItem>
                <MenuItem value='High'>High</MenuItem>
              </TextField>
            )}
          />
          <Controller 
            name="dueDate"
            rules={{ required: 'Duedate is required' }}
            control={control}
            render={({ field, fieldState }) => (
              <DatePicker
                value={dayjs(field.value)}
                disablePast
                format='ddd, MMM DD YYYY'
                views={['year', 'month', 'day']}
                onChange={(value) => field.onChange(value.toISOString())}
                onAccept={(value) => field.onChange(value.toISOString())}
                slotProps={{
                  textField: {
                    error: !!fieldState.error,
                    helperText: fieldState.error?.message
                  }
                }}
              />
            )}
          />
        </Stack>
        <Button
          loading={isLoading}
          variant="contained"
          type="submit"
          color="primary">
          Update
        </Button>
      </Stack>
    </AppCard>
  )
}