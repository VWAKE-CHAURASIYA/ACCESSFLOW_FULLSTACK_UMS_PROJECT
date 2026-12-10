/*STEP 61: HERE FIRST CREATE THE 'useAuth' COMPONENT, WE CAN USE THIS useAuth()  COMPONENT throughout our React project wherever WE need authentication-related data or functions. However, WE do not need to call it in every component.

Your code creates a custom React hook called useAuth.
1. Why do we create useAuth?
Instead of writing this in every component:
const context = useContext(AuthContext);


WE can simply write:
const auth = useAuth();


This makes your code cleaner and avoids repeating the same context-consumption logic.
2. Where can we use useAuth?
For example:

Login component
const { login } = useAuth();


Navbar component
const { isAuthenticated, user, logout } = useAuth();


Protected route component
const { isAuthenticated, isAuthLoading } = useAuth();


Dashboard component
const { user } = useAuth();


WE only call it in components that need authentication information or functions.  */


import { useContext } from "react";
import { AuthContext } from "../auth/auth.context";

const useAuth = ()=>
{
    const context = useContext(AuthContext);
    if(!context)
    {
        throw new Error("useAuthContext Context is Not Inside of AuthProvider Tag");
    }
    return context;
}


export default useAuth;