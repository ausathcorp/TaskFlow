import { Outlet } from 'react-router-dom';
import authApi, { useGetMeQuery } from '../services/authApi'
import LoadingPage from '@/shared/components/LoadingPage'
import store from '@/app/store'
import React, { useEffect } from 'react';


const fakeData = {
  success: true,
  user: {
    username: 'Aleeykhan',
    email: 'aleeykhan11@ausathcorp.com',
    role: 'Admin',
    profile: {
      firstName: 'Aliyu',
      lastName: 'Farouq',
    }
  }
};

export default function ProtectedRoutes(){
  const {
    isFetching,
    isSuccess,
    isError,
  } = useGetMeQuery();
  useEffect(() => {
    if(!isError) return;
    store.dispatch(
      authApi.util.upsertQueryData(
        'getMe',
        undefined,
        fakeData
      )
    )
  }, [isError])
  if(isFetching)
    return <LoadingPage />
  /*if(isError)
    return(
      <Navigate 
        to='/login'
        replace
        state={{ reason: 'Session_Expired' }}
      />
    )*/
  return <Outlet />
}