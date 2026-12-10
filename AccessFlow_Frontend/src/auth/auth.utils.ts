//STEP 51: AFTER CREATING THE TYPES AND INTERFACES, NOW PERFORMING AUTHENTICATION AND AUTHERIZATION:
// HERE WE FIRST IMPORT THE AXIOSINSTANCE THEN WE CREATE THE FUNCTIONS:

import { RolesEnum, type IAuthUser } from "../types/auth.types";
import axiosInstance from "../utils/axiosInstance";

/*THIS IS THE SET SESSION FUNCTION ,Because we have two situations:
1. User logs in → We receive an access token (string).
2. User logs out → We remove the access token (null)..*/

/*Why do we store the token?
Because after refreshing the page, we may still need the user's login session.
Without persistent storage, a token held only in a React variable would be lost when the page reloads.*/

export const setSession = (accessToken: string | null) => {
  if (accessToken) {
    localStorage.setItem("accessToken", accessToken);
    axiosInstance.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
  } else {
    localStorage.removeItem("accessToken");
    delete axiosInstance.defaults.headers.common.Authorization; //Removes the default Authorization header from Axios. [Why?] Because after logout, we should not continue sending the old JWT token with future API requests.
  }
};

//NOW CREATING A FUNCTION FOR , GET SESSION , WHERE WE SIMPLEY ACCESS THE 'ACCESS TOKENS' FROM THE BROWSER STORAGE:
export const getSession = () => {
  return localStorage.getItem("accessToken");
};

//NOW THESE, WE WILL FURTHER [USE IN OUR CONTEXT], THESE TWO FUNCITONS ARE OUR UTILITIES.

/*STEP 52: Managing role-based access, Now we are moving from Authentication to Authorization.
Remember the difference:
- Authentication: Who are you? (Are you logged in?)
- Authorization: What are you allowed to do? (Are you an OWNER, ADMIN, MANAGER or USER?)
4. allAccessRoles array*/

export const allAccessRoles = [
  RolesEnum.OWNER,
  RolesEnum.ADMIN,
  RolesEnum.MANAGER,
  RolesEnum.USER,
];

export const managerAccessRoles = [
  RolesEnum.OWNER,
  RolesEnum.ADMIN,
  RolesEnum.MANAGER,
];

export const adminAccessRoles = [RolesEnum.OWNER, RolesEnum.ADMIN];

export const ownerAccessRoles = [RolesEnum.OWNER];


//CREATING allowedRolesForUpdateArray() Function:
export const allowedRolesForUpdateArray = (
  loggedInUser?: IAuthUser,
): string[] => {
  return loggedInUser?.roles.includes(RolesEnum.OWNER)
    ? [RolesEnum.ADMIN, RolesEnum.MANAGER, RolesEnum.USER]
    : [RolesEnum.MANAGER, RolesEnum.USER];
};

//CREATE ANOTHER MEHTOD: This function is intended to check whether a logged-in user is authorized to change another user's role.
export const IsAuthorizedForUpdateRole = (
  loggedInUserRole: string,
  selectedUserRole: string,
) => {
  let result: boolean = true;

  if (
    loggedInUserRole === RolesEnum.OWNER &&
    selectedUserRole === RolesEnum.OWNER
  ) {
    result = false;
  } 
  else if (
    loggedInUserRole === RolesEnum.ADMIN &&
    (selectedUserRole === RolesEnum.OWNER ||
      selectedUserRole === RolesEnum.ADMIN)
  ) {
    result = false;
  }
  return ( loggedInUserRole === RolesEnum.OWNER || loggedInUserRole === RolesEnum.ADMIN); //THIS LINE IS IMPORTANT, SUGGESTING THAT, IT IS TURE , IF THE ROLE IS ADMIN OR OWNER. 
};

/*This code is part of your authentication and authorization system in your React + ASP.NET Core User Management System.
It performs four main responsibilities:
1.Manages JWT access tokens (login/logout).
2.Retrieves the currently stored access token.
3.Defines which roles can access particular features.
4.Determines which user roles can be assigned or updated by a logged-in user. */
