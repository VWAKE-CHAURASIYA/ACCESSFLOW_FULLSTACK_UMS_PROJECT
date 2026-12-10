//STEP 63: HERE WE CREATE AN INTERFACE FOR OUR PROPS GUARD: 
//WE WILL RECEIVE A ROLES ARRAY AND WE WILL DECIDE THE NEXT STEP BASED ON THIS ARRAY: 

import { Navigate, Outlet } from "react-router-dom";
import AuthSpinner from "../Components/general/AuthSpinner";
import useAuth from "../hooks/useAuth.hook"
import { PATH_PUBLIC } from "../routes/paths";

interface IProps{
    roles: string[],
};

const AuthGuard = ({roles}:IProps)=>
{
    const {isAuthenticated, user, isAuthLoading} = useAuth();
    //HERE WE CHECK, DO WE HAVE ACCESS TO THE REQUESTED PAGE [THE PAGE WILL BE RENDERED IN <OUTLET>]
    const hasAccess = isAuthenticated && user?.roles.find((q)=>roles.includes(q));

    if(isAuthLoading)
    {
        return <AuthSpinner/>
    }
    return hasAccess ? <Outlet/> : <Navigate to ={PATH_PUBLIC.unauthorized}/>
}

export default AuthGuard;