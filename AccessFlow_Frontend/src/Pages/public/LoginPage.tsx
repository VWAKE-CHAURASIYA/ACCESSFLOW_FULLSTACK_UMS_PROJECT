//STEP 74: JUST LIKE CREATING A REGISTRATION PAGE, NOW CREATING A LOGIN PAGE, WHERE FIRST WE ACCESS THE LOGIN FUNCITONALITY USING 'useAuth' AND THEN CREATE A LOGINSCHEMA, THEN USE THAT SCHEMA FOR REACT-HOOK-FORM, THEN PROCESS THE DATA AND SEND IT TO BACKEND, THEN DESIGN THE PAGE AND TEST ITS WORKING...

import { useState } from "react";
import useAuth from "../../hooks/useAuth.hook"
import * as Yup from 'yup';
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import InputField from "../../Components/general/InputField";
import { Link } from "react-router-dom";
import { PATH_PUBLIC } from "../../routes/paths";
import Button from "../../Components/general/Button";
import type { ILoginDto } from "../../types/auth.types";

import BrandLogo from "../../images/AccessFlow_Logo.png"


const LoginPage = () => {
  const {login} = useAuth();
  const[loading, setLoading] = useState<boolean>(false);

  //CREATE THE LOGIN SCHEMA: 
  const LoginSchema = Yup.object().shape({
    userName: Yup.string().required("UserName is Required"),
    password: Yup.string().required("Password is Required"),
  });

  //ONCE LOGIN SCHEMA IS CREATED, NOW CREATE A REACT-HOOK-FORM, BY DESTRUCING ITS PROPS AND USE IT: 
  const {control, handleSubmit, formState:{errors}, reset} = useForm<ILoginDto>({
    resolver: yupResolver(LoginSchema),    //PASSING THE LOGIN SCHEMA INTO THE YUP
    defaultValues: {
      userName: "",
      password: "",
    }
  });

  //NOW PROCESS THE DATA AND SEND THEM TO A BACKEND, MEANS WE CREATE A METHOD, WHEN FORM IS SUBMITTED: 
  const onSubmitLogin = async(data: ILoginDto)=>
  {
       try {
        setLoading(true);
        await login(data.userName, data.password);   //DATA IS PASSED
        setLoading(false);
       } catch (error) {
        setLoading(false);
        const err = error as {data: string, status: number};
        const {data, status} = err;
        if(status === 401)
        {
          toast.error("Invalid UserName or Password");
        }
        else{
          toast.error("An Error Occurred! Please Contact to Developer 'Vivek Chaurasiya' ");
        }
       }
  }

  return (
    <div className="flex items-center justify-center w-full min-h-[calc(100dvh-80px)] bg-[#9FC8FD]">
      {/* LEFT SIDE */}
        <div className=" w-1/2 h-1/2 flex items-center justify-center hidden">
        <img src={BrandLogo} alt="BrandLogo" className="w-[60%] h-[50%] rounded-4xl" />
      </div>
      {/* RIGHT SIDE - LOGIN FORM  */}
      <form onSubmit={handleSubmit(onSubmitLogin)} className="shadow-[0px_5px_15px_rgba(0,0,0,0.35)] p-4 rounded-2xl">
      <h1 className="text-center text-lg font-bold text-black uppercase my-4">Login Page</h1>
      {/* THEN DEFINE THE INPUT FIELDS, BUT AS I HAVE ALREADY DESIGNED REUABLE INPUT FILED, SO USING IT WE CAN DO THAT MORE EASILY  */}
      <InputField control={control} inputType="text" label="UserName" inputName="userName" error = {errors.userName?.message}/>
      <InputField control={control} inputType="password" label="Password" inputName="password" error = {errors.password?.message}/>

      <div className="flex">
        <h1 className="text-black py-4">Don't Have An Account</h1>
        <Link to={PATH_PUBLIC.register} className="text-blue-700 my-4 mx-3 curor-pointer">Register</Link>
      </div>
      <div className="flex justify-center items-center gap-4">
         <Button varient="secondary" type="button" label="Reset" onClick={()=>reset()}/>
          <Button varient="primary" type="submit" label="Login" loading={loading} onClick={()=>{}}/>
      </div>
      </form>
    </div>
  )
}

export default LoginPage