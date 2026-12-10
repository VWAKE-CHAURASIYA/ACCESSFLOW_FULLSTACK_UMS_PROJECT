//STEP 47: HERE I NEED TO DEFINE THE INSTANCE FOR 'AXIOS' . We use Axios in React to communicate with the backend API. It allows our frontend application to send HTTP requests to the backend and receive responses.

import axios from 'axios';
import { HOST_API_KEY } from './globalConfig';

const axiosInstance = axios.create({ baseURL: HOST_API_KEY});


//AFTER THIS, WE NEED TO USE : 'INTERCEPTORS: Axios interceptors allow us to execute some common logic automatically whenever an HTTP request is sent or an HTTP response is received. 
/*

For this React + ASP.NET Core User Management System, interceptors are particularly useful because you have:
- JWT authentication.
- Login and registration.
- Protected dashboard pages.
- Role-based authorization.
- User management APIs.
- Message and log APIs.

Instead of writing the same logic repeatedly in every API call, we can centralize it using interceptors.
Let's understand this from the beginning:-> 

1. First, understand how Axios works
Suppose React frontend wants to communicate with your ASP.NET Core backend.

For example, you want to retrieve all registered users.

Your frontend sends:
axios.get("https://localhost:7237/api/Auth/users");

[The request travels to your ASP.NET Core Web API :
React frontend -> Axios sends HTTP request -> ASP.NET Core Web API -> Processes the request -> HTTP response -> Returns data or an error]

Now, imagine we have 20 different API calls.

You might need to:
- Attach the JWT token to every request.
- Handle expired or invalid tokens.
- Handle common server errors.
- Process responses consistently.
Writing all this logic separately for 20 API calls would be repetitive.

This is where {interceptors} help us.

2. What exactly are interceptors?
An interceptor is a function that runs automatically at a particular point in the Axios request-response lifecycle.

Axios provides two main types:
1. Request interceptor : Runs before the HTTP request is sent to the backend.

Example: Automatically attach the JWT token.

2. Response interceptor :Runs after the backend sends a response.
Example: Handle 401 Unauthorized errors or process common errors.*/



axiosInstance.interceptors.response.use(
    (Response)=>Response,
    (error)=> Promise.reject((error.response && error.response) || "General Axios Error Happened..")
);


//BEFORE GOING TO NEXT STEP, IN AXIOSINSTANCE, HERE WE HAVE A PROBLEM,  HERE WE MUST EXPORT DEFAULT AXIOS, NOT THE AXIOSINSTANCE , SO WE MAKE DAFAULT EXPORT OF AXIOSINSTANCE: 
// export default axios;
export default axiosInstance; //NOW IT'S TRUE