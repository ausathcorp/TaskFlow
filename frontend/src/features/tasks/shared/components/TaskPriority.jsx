import { styled } from '@mui/material/styles'
import Chip from '@mui/material/Chip'
import CircleIcon from '@mui/icons-material/Circle'

const TaskPriorityChip = styled(Chip)(({theme, variant}) => ({
  backgroundColor: 'transparent',
  //border: '1px solid black',
  //borderColor: theme.palette.divider,
  textDecoration: 'italic',
  color: theme.palette.text.primary,
  fontWeight: 416,
  ...(variant === 'Low' && {
    //backgroundColor: theme.palette.success.subtle,
    color: theme.palette.primary.main,
    '& .MuiChip-icon': { color: theme.palette.primary.main }
  }),
  ...(variant === 'Medium' && {
    //backgroundColor: theme.palette.primary.subtle,
    color: theme.palette.warning.main,
    '& .MuiChip-icon': { color: theme.palette.warning.main }
  }),
  ...(variant === 'High' && {
    //backgroundColor: theme.palette.error.subtle,
    color: theme.palette.error.main,
    '& .MuiChip-icon': { color: theme.palette.error.main }
  })
}));

export default function TaskStatus({ variant, size='small' }){
  return(
    <TaskPriorityChip
      icon={<CircleIcon fontSize='small' />}
      variant={variant}
      size={size}
      label={variant}
    />
  )
}