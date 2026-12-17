import { styled } from '@mui/material/styles'
import Chip from '@mui/material/Chip'

const TaskStatusChip = styled(Chip)(({theme, variant}) => ({
  backgroundColor: theme.palette.actionDisabled,
  color: theme.palette.text.primary,
  fontWeight: 416,
  ...(variant === 'Pending' && {
    backgroundColor: theme.palette.primary.subtle,
    color: theme.palette.primary.main
  }),
  ...(variant === 'In_Progress' && {
    backgroundColor: theme.palette.warning.subtle,
    color: theme.palette.warning.main
  }),
  ...(variant === 'Completed' && {
    backgroundColor: theme.palette.success.subtle,
    color: theme.palette.success.main
  }),
  ...(variant === 'Overdue' && {
    backgroundColor: theme.palette.error.subtle,
    color: theme.palette.error.main
  })
}));

export default function TaskStatus({ variant, size='small' }){
  return(
    <TaskStatusChip
      variant={variant}
      size={size}
      label={variant}
    />
  )
}