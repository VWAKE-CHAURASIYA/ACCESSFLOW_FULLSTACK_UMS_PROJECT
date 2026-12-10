//STEP 91: CREATING A COMPONET, THAT TAKES RECIVERNAME, AND TEXT USING USERNAMECOMBOBOX COMPONET, AND ALONG WITH THAT WE USE , USE FORM HOOK TO HANDLE FORMS DATA: 

import { useEffect, useState } from "react"
import {  useNavigate } from "react-router-dom";
import * as Yup from 'yup'
import axiosInstance from "../../utils/axiosInstance";
import { CREATE_MESSAGE_URL, USERNAMES_LIST_URL} from "../../utils/globalConfig";
import toast from "react-hot-toast";
import type { ISendMessageDto } from "../../types/message.types";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Spinner from "../../Components/general/Spinner";
import UsernamesComboBox from "../../Components/dashboard/send-message/UsernamesComboBox";
import InputField from "../../Components/general/InputField";
import Button from "../../Components/general/Button";
import { PATH_DASHBOARD } from "../../routes/paths";

const SendMessagePage = () => {
  const [username, setUserName] = useState<string[]>([]);   //WE WANT AN ARRAY FOR THE USER LIST TYPE
  const[loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  //CREATING AN SCHEMA, FOR SENDING THE TEXT MESSAGES: 
  const SendMessageSchema = Yup.object().shape({
    receiverUserName : Yup.string().required("UserName is Requried").oneOf(username, "Invalid UserName"),
    text : Yup.string().required("Message Text is Required"),
  });

  //ONCE DEFINED THE SENDMESSAGE SCHEMA TO VALIDATE THE INPUT ERRORS, NOW I NEED TO CREATE A USEFORM HOOK TO ACCESS THE PROPERTIES: 
  //destructuring the properties returned by the useForm() hook from React Hook Form.
  const {control, handleSubmit, formState:{errors} , reset, } = useForm<ISendMessageDto>(  
    {
      resolver: yupResolver(SendMessageSchema),
      defaultValues: {
        receiverUserName: "",
        text: "",
      },
    }
  );

  // ONCE DEFINED THE SCHEMA AND USEFORM HOOK TO HANDLE THE PROPS,NOW GETTING THE LIST OF USERS FIRST, SO CREATE A METHOD TO GET A LIST OF USER FROM THE USER_LIST_URL. 

  const getUserNameList = async()=>{
    try {
      setLoading(true);
     const response =  await axiosInstance.get<string[]>(USERNAMES_LIST_URL);   //COMING FORM UTILS>GLOBALCONFIG: 
     const {data} = response;  //DESTRUCTURE THE RESPONSE WHICH WE GET IT FROM THE SERVER, TO USE IT. 
     setUserName(data);
     setLoading(false);
    } catch (error) {
    toast.error("An Error Occurred ! Please Contact to a Developer'");
    setLoading(false);
    }
  }

  useEffect(()=>
  {
    getUserNameList();   //WHENEVER WE GET THE API FROM DATA, ITS BEST PRACTISE TO USE THE USEEFFECT HOOK, THAT DEALS WITH THE SIDE EFFECTS. 
  },[])

  //ONCE WE GET THE USERNAME, NOW CREATE A METHOD, TO SEND THE TEXT MESSAGE TO THE MESSAGEDTO. 
  const onSubmitSendMessageForm = async(data: ISendMessageDto)=>{
      try {
        setLoading(true);
        const newMessage : ISendMessageDto = {
          receiverUserName : data.receiverUserName,
          text : data.text,
        };
        await axiosInstance.post(CREATE_MESSAGE_URL, newMessage);     //CREATING A MESSAGE
        setLoading(false);
        toast.success("Your Message Send Successfully...");
        navigate(PATH_DASHBOARD.inbox);
      } catch (error) {
        setLoading(false);
        reset()
        const err = error as {data: string, status: number};
        if(err.status == 400)
        {
          toast.error(err.data);
        }
        else{
          toast.error("An Error Occurred! Please Contact to Developer ");
        }
        }
  };

  if(loading)
  {
    return <div className="w-full">
      <Spinner/>
    </div>
  }

  return (
    <div className="w-full">
  <h1 className="text-center text-xl my-3 font-bold">Send Message</h1>
  <div className="my-1 mx-1 py-1 px-1">
    <form onSubmit={handleSubmit(onSubmitSendMessageForm)}>
      <UsernamesComboBox usernames={username} control={control} name="receiverUserName" errors={errors.receiverUserName?.message}/>
      <InputField control={control} label="Text" inputName="text" errors={errors.text?.message}/>

      <div className="flex items-center justify-center gap-2 my-5 ] ">
        <Button varient="secondary" type="button" label="Discard" onClick={()=>navigate(PATH_DASHBOARD.inbox)}/>
        <Button varient="primary" type="submit" label="Send" onClick={()=>{}} loading={loading}/>
      </div>
    </form>
  </div>
    </div>
  )
  };

export default SendMessagePage