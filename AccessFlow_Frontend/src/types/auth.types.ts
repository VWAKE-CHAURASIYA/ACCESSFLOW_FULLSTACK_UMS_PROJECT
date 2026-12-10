//STEP 50: DEFINING THE INTERFACE AND TYPES REALTED TO AUTH :

export interface IRegisterDto {
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
  password: string;
  address: string;
}

export interface ILoginDto {
  userName: string;
  password: string;
}

export interface IUpdateRoleDto {
  userName: string;
  newRole: string;
}

export interface IAuthUser {
  id: string;
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
  createdAt: string;
  roles: string[];    //ARRAY OF STRING
}

export interface ILoginResponseDto {
  newToken: string;
  userInfo: IAuthUser;
}

//What is the current authentication state? It is generally used with useReducer and React Context API.
export interface IAuthContextState {
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  user?: IAuthUser;
}

//AFTER, THIS I WANT TO DEFINE AN ENUM:  What operations can change authentication state?
export enum IAuthContextActionTypes {
  INITIAL = "INITIAL",
  LOGIN = "LOGIN",
  LOGOUT = "LOGOUT",
}

export interface IAuthContextAction {
  //What does the reducer receive?
  type: IAuthContextActionTypes;
  payload?: IAuthUser;
}

/*
This interface defines the public properties and functions provided by your AuthContext.

For example, in your Login component:
const { login } = useAuth();

await login("vivek123", "Password@123");

In your Navbar:
const { user, isAuthenticated, logout } = useAuth();

In your Dashboard:
const { user } = useAuth();
console.log(user?.roles);

The important point: Other components don't need to know how login or logout is implemented internally. They just use the functions provided by the context. */

//THIS IS THE INTERFACE FOR OUR CONTEXT, AND IT IS REALLY VERY IMPORTANT: 
export interface IAuthContext {
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  user?: IAuthUser;

  login: (username: string, password: string) => Promise<void>;//HERE WE DEFINE LOGIN METHOD THAT RETURN PROMISE.
  
  register: (
    firstName: string,
    lastName: string,
    userName: string,
    email: string,
    password: string,
    address: string,
  ) => Promise<void>;

  logout: () => void;
}

//What roles are available in your application?,create this enum to avoid repeatedly writing role names as strings.
export enum RolesEnum {
  OWNER = "OWNER",
  ADMIN = "ADMIN",
  MANAGER = "MANAGER",
  USER = "USER",
}
