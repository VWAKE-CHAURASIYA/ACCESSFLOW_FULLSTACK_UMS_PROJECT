//STEP 73: IMPLEMENTING AND DESIGN THE REGISTER PAGE, WITH TAKING THE REFERENCE FO INPUTFIELD.TSX FILE AND USING REACT-HOOK-FORM :

import { useState } from "react";
import useAuth from "../../hooks/useAuth.hook";
import * as Yup from "yup"; //YUP IS USED TO DEFINE VALIDATION ERROR...
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import InputField from "../../Components/general/InputField";
import { Link } from "react-router-dom";
import { PATH_PUBLIC } from "../../routes/paths";
import Button from "../../Components/general/Button";
import type { IRegisterDto } from "../../types/auth.types";
import BrandLogo from "../../images/AccessFlow_Logo.png"


const RegisterPage = () => {
  //FIRST I NEED TO CREATE THE STATES FOR LOADING AND TAKING THE FUCNTIONALITY OF 'REGISTRAION' USING 'useAuth' CONTEXT API:
  const [loading, setLoading] = useState<boolean>(false);
  const { register } = useAuth();

  //ONCE TAKING REFERNCE FOR REGISTRATION, NOW DEFINE THE REGISTER SCHEMA, FOR REACT-HOOK-FORM:
  const registerSchema = Yup.object().shape({
    firstName: Yup.string().required("First Name is Required"),
    lastName: Yup.string().required("Last Name is Required"),
    userName: Yup.string().required("UserName is Required"),
    email: Yup.string()
      .email("Please Enter a Valid Email")
      .required("Email is Required"),
    password: Yup.string()
      .required("Password is Required")
      .min(8, "Password Must Be Atleast 8 Characters"),
    address: Yup.string().required("Address is Required"),
  });

  //ONCE SCHEMA IS CREATED, NOW CREATING A USE-FORM, AND DESTRUCTURING ITS USEFULL PROPS THAT WE USE IT, AND RECEIVING THE DATA FROM <IREGISTERDTO>:
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<IRegisterDto>({
    resolver: yupResolver(registerSchema), //PASSING THE REGISTER SCHEMA HERE...
    defaultValues: {
      firstName: "",
      lastName: "",
      userName: "",
      email: "",
      password: "",
      address: "",
    },
  });

  //NOW, WE NEED TO PROCESS THE DATA AND SEND THEM TO BACKEND, BY CREATING A METHOD LIKE: [ONSUBMITREGISTER], HERE WE PASS THE DATA AS IREGISTERDTO, BECAUSE FORM THERE, WE SEND OR RECIVE THE DATA:
  const onSubmitRegister = async (data: IRegisterDto) => {
    try {
      setLoading(true);
      await register(
        data.firstName,
        data.lastName,
        data.userName,
        data.email,
        data.password,
        data.address,
      );
      setLoading(false);
    } catch (error) {
      setLoading(false);
      const err = error as { data: string; status: number };
      const { data, status } = err;
      if (status === 400 || status === 409) {
        toast.error(data);
      } else {
        toast.error("An Error Occurred! Please Contact to Developer 'Vivek Chaurasiya' ");
      }
    }
  };

  return (
    <div className="flex items-center justify-around w-full h-[calc(100vh-80px)] gap-3 bg-[#9FC8FD]">
      {/* left side */}
      <div className="w-1/2 h-1/2 hidden flex items-center justify-center">
        <img src={BrandLogo} alt="BrandLogo" className="w-[60%] h-[50%] rounded-4xl" />
      </div>
      {/* right side */}
      <form onSubmit={handleSubmit(onSubmitRegister)} className="shadow-[0px_5px_15px_rgba(0,0,0,0.35)] p-3 rounded-2xl">
        <h1 className="text-center text-xl font-bold text-black uppercase my-3">Registration Form</h1>
        {/* THEN, WE DEFINE THE INPUTS FOR REGISTRATION FORM, WITH THE HELP OF INPUTFILED.TSX:  */}
        <InputField
          control={control}
          label="First Name"
          inputName="firstName"
          inputType="text"
          error={errors.firstName?.message}
        />
        <InputField
          control={control}
          label="Last Name"
          inputName="lastName"
          inputType="text"
          error={errors.lastName?.message}
        />
        <InputField
          control={control}
          label="User Name"
          inputName="userName"
          inputType="text"
          error={errors.userName?.message}
        />
        <InputField
          control={control}
          label="Email"
          inputName="email"
          inputType="text"
          error={errors.email?.message}
        />
        <InputField
          control={control}
          label="Password"
          inputName="password"
          inputType="password"
          error={errors.password?.message}
        />
        <InputField
          control={control}
          label="Address"
          inputName="address"
          inputType="text"
          error={errors.address?.message}
        />

        <div className="flex">
          <h1 className="text-black my-4">Already Have an Account</h1>
          <Link to={PATH_PUBLIC.login} className="text-blue-700 my-4 mx-3">
            Log in
          </Link>
        </div>

        <div className="flex justify-center items-center gap-4">
          <Button
            varient="secondary"
            type="button"
            label="Reset"
            onClick={() => reset()}
          />
          <Button
            varient="primary"
            type="submit"
            label="Register"
            onClick={() => {}}
            loading={loading}
          />
        </div>
      </form>
    </div>
  );
};

export default RegisterPage;
