//STEP 89: IMPLEMENT ALL MESSAGE PAGE:

import { useEffect, useState } from "react";
import type { IMessageDto } from "../../types/message.types";
import useAuth from "../../hooks/useAuth.hook";
import axiosInstance from "../../utils/axiosInstance";
import { ALL_MESSAGES_URL } from "../../utils/globalConfig";
import toast from "react-hot-toast";
import moment from "moment";
import Spinner from "../../Components/general/Spinner";
import { MdInput, MdOutput } from "react-icons/md";

const AllMessagePage = () => {
  const [message, setMessage] = useState<IMessageDto[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const { user } = useAuth(); //DESTRUCTURE THE USER FORM 'USEAUTH'

  //CREATING A METHOD TO GET THE MESSAGE FROM THE BACKEND:
  const getAllMessage = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get<IMessageDto[]>(ALL_MESSAGES_URL);
      const { data } = response;
      setMessage(data);
      setLoading(false);
    } catch (error) {
      toast.error(
        "An Error Occurred. Please Contact to Developer 'Vivek Chaurasiya' ",
      );
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllMessage();
  }, []);

  if (loading) {
    return (
      <div className="w-full">
        <Spinner />
      </div>
    );
  }

  // NOW RETURNING THE MESSAGES TO UI :-

  return (
    <div>
      <h1 className="text-xl font-bold text-center py-3 mb-1 ">All Messages</h1>
      <div className="w-full">
        <div className="grid grid-cols-12 gap-2 font-semibold w-full my-1 mx-1 px-1 py-1 border-2 text-sm">
           <span className="col-span-2" >Date</span>
            <span className="col-span-2">Type</span>
            <span className="col-span-2">Text</span>
            <span className="col-span-2">Sender</span>
            <span className="col-span-2">Receiver</span>
        </div>

        {message.map((item, index) => {
          return (
            <div key={index} className="grid grid-cols-12 gap-1 w-full my-1 mx-1 py-1 px-1 shadow-[0_4px_15px_rgba(0,0,0,0.12)] text-sm ">
              <span className="col-span-2">{moment(item.createdAt).fromNow()}</span>
              <span className="col-span-2">
                {item.senderUserName === user?.userName ? (
                  <MdOutput className="text-2xl text-purple-500" />
                ) : (
                  <MdInput className="text-2xl text-green-500" />
                )}
              </span>

              <span className="col-span-2">{item.text}</span>
              <span className="col-span-2 font-semibold text-red-700">{item.senderUserName}</span>
              <span className="col-span-2 font-semibold text-green-700">{item.receiverUserName}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllMessagePage;
