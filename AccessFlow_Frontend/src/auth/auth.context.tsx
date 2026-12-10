//CREATE AUTHCONTEXT PROVIDER, WITH ALL FUNCTIONALITIES:

import {
  createContext,
  useCallback,
  useEffect,
  useReducer,
  type ReactNode,
} from "react";

import {
  IAuthContextActionTypes,
  type IAuthContext,
  type IAuthContextAction,
  type IAuthContextState,
  type ILoginResponseDto,
} from "../types/auth.types";

import { useNavigate } from "react-router-dom";
import { getSession, setSession } from "./auth.utils";
import axiosInstance from "../utils/axiosInstance";

import {
  LOGIN_URL,
  ME_URL,
  PATH_AFTER_LOGIN,
  PATH_AFTER_LOGOUT,
  PATH_AFTER_REGISTER,
  REGISTER_URL,
} from "../utils/globalConfig";
import toast from "react-hot-toast";

/*STEP 53:[HERE WE CREATE THE CONTEXT] What are we trying to achieve with this code?
Imagine a user opens your application.

Your application needs to answer these questions:
1. Is the user already logged in?
2. Does the user have a valid JWT token?
3. What is the user's information?
4. Can the user log in?
5. Can the user register?
6. Can the user log out?
7. What should happen after login or logout?
Instead of implementing these functionalities separately in every component, we create one central AuthContextProvider. */

//WE NEED A 'REDUCER FUNCTION' FOR USEREDUCER HOOK:
const authReducer = (state: IAuthContextState, action: IAuthContextAction) => {
  /*ACTION WE GENERALLY CHECK USING COMPARING: 
  isAuthLoading tells us whether the application is still checking the user's authentication status.
- Initially: true because we are checking whether a valid token exists.
- After successful login: false because authentication is complete.
- After logout: false because the user is no longer authenticated. */

  if (action.type === IAuthContextActionTypes.LOGIN) {
    return {
      ...state,
      isAuthenticated: true,
      isAuthLoading: false,
      user: action.payload, //Payload generally refers to the actual data transmitted in an API request or response
    };
  }
  if (action.type === IAuthContextActionTypes.LOGOUT) {
    return {
      ...state,
      isAuthenticated: false,
      isAuthLoading: false,
      user: undefined,
    };
  }
  return state;
};

// AFTER THE REDUCER, WE NEED TO CREATE , AN INITIAL STATE OBJECT FOR OUR USE REDUCER HOOK:
const initialAuthState: IAuthContextState = {
  isAuthenticated: false,
  isAuthLoading: true,
  user: undefined,
};

//! NOW WE NEED TO CREATE OUR CONTEXT AND EXPORT IT.
export const AuthContext = createContext<IAuthContext | null>(null); //INITIAL VALUE WILL BE NULL.

//NOW, WE NEED TO CREATE ANINTERFACE, FOR OUR CONTEXT PROPS:
interface IProps {
  //WE KNOW, AN INTERFACE IS AN OBJECT AND INSIDE OF THIS PROPS, WE NEED TO DEFINE THE CHILDREN WITH THE VALUE REACTNODE.
  children: ReactNode;
}

//STEP 54:  NOW ,WE CREATE A COMPONENT TO MANAGE ALL 'AUTH FUNCTIONALITIES' AND EXPORT IT AND USE IT:
const AuthContextProvider = ({ children }: IProps) => {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);
  const navigate = useNavigate();

  //STEP 55: INITIALISATION METHOD: TO INITIALISE OUR REDUCER , WHEN WE ARE STARTING OUR PROGRAM:
  const initializeAuthContext = useCallback(async () => {
    try {
      const token = getSession();

      if (token) {
        //VALIDATE TOKEN, BY CALLING THE 'BACKEND':
        const response = await axiosInstance.post<ILoginResponseDto>(ME_URL, {
          token,
        });

        //IN RESPONSE, WE RECEIVE 'JWT TOKEN' AND 'USER DATA':
        const { newToken, userInfo } = response.data;
        setSession(newToken); //SET THE NEWTOKEN TO 'SETSESSION' AND THIS WOULD BE SAVE TO LOCALSTAORAGE.
        dispatch({
          type: IAuthContextActionTypes.LOGIN,
          payload: userInfo,
        });
      } else {
        setSession(null);
        //dispatch means sending an action to the reducer so that the reducer can update the application state.
        dispatch({
          type: IAuthContextActionTypes.LOGOUT,
        });
      }
    } catch (error) {
      setSession(null);
      dispatch({
        type: IAuthContextActionTypes.LOGOUT,
      });
    }
  }, []); //WE USE CALLBACK TO AVOID, UNNECESSARY RENDER AND INSIDE IT WE CREATE A ASYNC FUNCTION

  // STEP 56:IN START OF APPLICATION, WE CALL 'INITIALIZEAUTHCONTEXT' TO BE SURE ABOUT AUTHENTICATION STATUS:
  useEffect(() => {
    console.log("AuthContext Initialization Start");
    initializeAuthContext()
      .then(() => console.log("Initialize Context was Successfull"))
      .catch((error) => console.log(error));
  }, []);

  //STEP 57: CREATE A REGISTRATION METHOD: FOR REGISTERING THE USER TO THE WEBSITE [here we use: useCallback hook in React is used to memorize (remember) a function between component renders.In simple words.It prevents React from creating a new function every time a component re-renders, as long as its dependencies have not changed.]:

  const register = useCallback(
    async (
      firstName: string,
      lastName: string,
      userName: string,
      email: string,
      password: string,
      address: string,
    ) => {
      //CALLING THE BACKEND TO GET THE DATA, AND FEED INTO THE REGISTER:
      const response = await axiosInstance.post(REGISTER_URL, {
        firstName,
        lastName,
        userName,
        email,
        password,
        address, //This object is serialized into JSON by Axios and sent in the HTTP request body.
      });
      console.log("Register Result :", response); //GETTING THE REGISTER RESULT
      toast.success("Register was Successfull, Please Login...");
      navigate(PATH_AFTER_REGISTER);
    },
    [],
  );

  //STEP 58: NOW DEFINING THE NEXT FUNCTIONALITY OF OUR CONTEXT, WHICH IS FOR LOGIN FUNCTIONALITY:
  const login = useCallback(async (userName: string, password: string) => {
    //DEFINE RESPONSE, THAT WE GET USING AXIOSINSTANCE, AND GET RETURN TYPE IS ILOGINRESPONSEDTO.
    const response = await axiosInstance.post<ILoginResponseDto>(LOGIN_URL, {
      userName, //PASSING DATA TO THE SERVER/BACKEND..
      password,
    });
    toast.success("Login Was Successfull");

    // IN RESPONSE, WE RECEIVE [JWT TOKENS AND USER DATA]:
    const { newToken, userInfo } = response.data;
    setSession(newToken);
    dispatch({
      type: IAuthContextActionTypes.LOGIN,
      payload: userInfo,
    });
    navigate(PATH_AFTER_LOGIN);
  }, []);

  //STEP 59: NOW DEFINING THE FUNCTIONALITY FOR THE LOGOUT:
  const logout = useCallback(() => {
    setSession(null);
    dispatch({
      type: IAuthContextActionTypes.LOGOUT,
    });
    navigate(PATH_AFTER_LOGOUT);
  }, []);

  //WE CREATE AN OBJECT FOR VALUES OF CONTEXT PROVIDER.
  //THIS WILL KEEP OUR CODES MORE READABLE:
  const valuesObject = {
    isAuthenticated: state.isAuthenticated,
    isAuthLoading: state.isAuthLoading,
    user: state.user,
    register,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={valuesObject}>{children}</AuthContext.Provider>
  );
};

export default AuthContextProvider;

//STEP 60: ONCE CREATED, GO TO MAIN.TSX FILE, AND WRAP THE APP SURROUNDED BY AUTHCONTEXTPROVIDER.
