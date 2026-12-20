import { useCreateTaskMutation } from "../services/tasksApi";
import { useForm } from "react-hook-form"
import { useSnackbar } from '@/features/snackbar'
import dayjs from 'dayjs'

const defaultValues = {
  title: '',
  description: '',
  assignedTo: '',
  priority: '',
  dueDate: '',
};

export default function useCreateTaskForm(){
  const snackbar = useSnackbar()
  const [createTask, { isLoading }] = useCreateTaskMutation();
  const { 
    register,
    formState: { errors },
    handleSubmit,
    control,
    reset
  } = useForm({ defaultValues });

  const onSubmit = async (data) => {
    try{
      console.log({ createTask: data })
      let res = await createTask(data).unwrap();
      if(res.success){
        snackbar({
          message: res.message,
          variant: 'filled',
          severity: 'success'
        });
        reset();
      }
    } catch(err){
      snackbar({
        message: err.data?.message || 'Create task failed',
        variant: 'filled',
        severity: 'error'
      });
    }
  }
  return {
    isLoading,
    register,
    handleSubmit,
    onSubmit,
    control,
    errors
  }
}