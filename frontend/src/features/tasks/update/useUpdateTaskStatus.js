import { useUpdateTaskStatusMutation } from '../services/tasksApi'
import { useSnackbar } from '@/features/snackbar'

export default function useUpdateTaskStatus(taskId){
  const snackbar = useSnackbar();
  const [updateTaskStatus, { isLoading }] = 
    useUpdateTaskStatusMutation();
  const updateStatus = async status => {
    try{
      let response = await updateTaskStatus({taskId, status}).unwrap();
      if(response.success){
        //update local task status
        // with response.updatedTask.
        snackbar({
          message: response.message || 'Status updated',
          severity: 'success',
          variant: 'filled'
        });
      }
    } catch (err) {
      snackbar({
        message: err.data?.message || 'Failed to update status',
        severity: 'error',
        variant: 'filled'
      });
    }
  }
  return {
    isLoading,
    updateStatus
  }
}