import { useSelector } from 'react-redux'
import { selectCurrentUser } from '../services/authApi'

export function useCurrentUser(){
  const user = useSelector(selectCurrentUser);
  return user
}