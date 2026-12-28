import { useUpdateTaskMutation } from '../services/tasksApi'
import { useForm } from 'react-hook-form'
import { useSnackbar } from '@/features/snackbar'
import dayjs from 'dayjs'

const defaultValues = ({
  title: '',
  assignedTo: '',
  priority: '',
  dueDate: '',
  description: '',
});

export default function useUpdateTaskForm(taskId){
  const snackbar = useSnackbar();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    control,
  } = useForm({ defaultValues });
  
  const [updateTask, {
    isLoading,
  }] = useUpdateTaskMutation();

  const onSubmit = async(data) => {
    try{
      let response = await updateTask({taskId, data}).unwrap();
      if(response.success){
        snackbar({
          message: response.message,
          severity: 'success',
          variant: 'filled'
        });
        
      }
    } catch(err) {
      console.log(err)
      snackbar({
        message: err?.data?.message || 'Task update failed',
        severity: 'error',
        variant: 'filled'
      });
    }
  }

  return {
    register,
    control,
    handleSubmit,
    onSubmit,
    isLoading,
    errors
  }
};