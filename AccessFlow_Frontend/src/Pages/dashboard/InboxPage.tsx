import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth.hook";
import axiosInstance from "../../utils/axiosInstance";
import { MY_MESSAGE_URL } from "../../utils/globalConfig";
import toast from "react-hot-toast";
import Spinner from "../../Components/general/Spinner";
import moment from "moment";
import type { IMessageDto } from "../../types/message.types";
import {MdOutput, MdInput} from 'react-icons/md';

//STEP 88: SIMILARLY CREATE A COMPONENT FOR INBOXPAGE: 

const InboxPage = () => {
  const { user } = useAuth();
  const [loading, isLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<IMessageDto[]>([]);

  const getMyMessage = async () => {
    try {
      isLoading(true);
      const response = await axiosInstance.get<IMessageDto[]>(MY_MESSAGE_URL);
      const { data } = response;
      setMessage(data);
      isLoading(false);
    } catch (error) {
        toast.error("An Error Occurred! Please Contact to Developer 'Vivek Chaurasiya' ");
    }
  };

  useEffect(()=>{
    getMyMessage();
  },[]);


  if(loading)
  {
    return <div className="w-full">
        <Spinner/>
    </div>
  }


  return <div>
    <h1 className="text-xl font-bold text-center py-3 mb-1 ">Inbox</h1>
    <div className="w-full">
        <div className="grid grid-cols-12 justify-center font-semibold w-full my-1 mx-1 px-1 py-1 border-2 text-sm ">
            <span className="col-span-2" >Date</span>
            <span className="col-span-1">Type</span>
            <span className="col-span-2 ml-5">Text</span>
            <span className="col-span-2">Sender</span>
            <span className="col-span-2">Receiver</span>
        </div>
        {
            message.map((item)=>(
                <div className="grid grid-cols-12 gap-1 w-full px-1 py-1 mx-1 my-1 shadow-[0_4px_15px_rgba(0,0,0,0.12)] text-sm" key={item.id}>
                 <span className="col-span-2">{moment(item.createdAt).fromNow()}</span>
                 <span className="col-span-2">{item.senderUserName === user?.userName ? (<MdOutput className="text-2xl text-purple-500"/>): (<MdInput className="text-2xl text-green-500"/>)}</span>
                 <span className="col-span-2">{item.text}</span>
                 <span className="col-span-2 text-red-700 font-semibold">{item.senderUserName}</span>
                 <span className="col-span-2 text-green-700 font-semibold">{item.receiverUserName}</span>
                </div>
            ))
        }
    </div>
  </div>;
};

export default InboxPage;
