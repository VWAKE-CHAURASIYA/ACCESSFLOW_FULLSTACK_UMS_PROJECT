//STEP 46: HERE WE WANT TO HAVE SOME CONFIGURATION FOR OUR PROJECT, SO IN THIS FIRST STEP: WE NEED TO IMPORT PATH OF 'DASHBOARD' AND PATH OF 'PATH_PUBLIC' FORM ROUTES/PATHS.

import { PATH_DASHBOARD, PATH_PUBLIC } from "../routes/paths";


//THEN, HERE I NEED TO DEFINE THE URL'S OF OUR 'BACKEND' BUT THIS IS THE GLOBAL CONFIGURATION, SO HERE WE CONFIG THE ROUTES FOR OUR AUTH: 

// ===============================
// BACKEND API CONFIGURATION
// ===============================
export const HOST_API_KEY = "https://localhost:7053/api";

// AUTH APIs
export const REGISTER_URL= "Auth/register";
export const LOGIN_URL = "Auth/login";
export const ME_URL = "Auth/me";
export const USERS_LIST_URL = "Auth/users";
export const UPDATE_ROLE_URL = "Auth/update-role";
export const USERNAMES_LIST_URL = "Auth/usernames";

// MESSAGE APIs
export const ALL_MESSAGES_URL = "/Messages";
export const CREATE_MESSAGE_URL = "/Messages/create";
export const MY_MESSAGE_URL = "/Messages/mine";

// LOG APIs
export const LOGS_URL = "/Logs";
export const MY_LOGS_URL = "/Logs/mine";



// ===============================
// FRONTEND REDIRECT CONFIGURATION
// ===============================
export const PATH_AFTER_REGISTER = PATH_PUBLIC.login;
export const PATH_AFTER_LOGIN = PATH_DASHBOARD.dashboard;
export const PATH_AFTER_LOGOUT = PATH_PUBLIC.home;

