import React from 'react'
import { Children } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthWrapper';
import { Loader2Icon } from 'lucide-react';

function ProtectedRoute(props) {
    const{userData , loading }= useAuth();
    // console.log('user data in protected route',userData);
    // const isLoggedIn= props.isLoggedIn;
    const children= props.children;

    if(loading){
        return <div className=' w-[100vw] h-[100vh] flex justify-center items-center'>
            <Loader2Icon  className='animate-spin h-10 w-10'></Loader2Icon>
        </div>
    }
    
    if(userData){
        return children;
    }
    else{
        return <Navigate to='/Login'></Navigate>
    }
}

export default ProtectedRoute