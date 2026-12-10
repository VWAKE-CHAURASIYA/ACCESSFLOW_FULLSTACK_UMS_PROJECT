//STEP 87: NOW IMPLEMENTING SYSTEM LOGS PAGE, [IT IS SAME AS [MYLOGS]] BUT HERE WE GET ALL THE USER SYSTEM INFORMATION: 

import { useEffect, useState } from "react"
import axiosInstance from "../../utils/axiosInstance";
import { LOGS_URL } from "../../utils/globalConfig";
import toast from "react-hot-toast";
import Spinner from "../../Components/general/Spinner";
import moment from "moment";
import type { ILogDto } from "../../types/log.types";

const SystemLogsPage = () => {
  const[myLogs, setMyLogs] = useState<ILogDto[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  //HERE FIRST WE DEFINE THE DEFINE THE METHOD, THAT GET THE INFORMATION FROM LOGINDTO, FORM THE GIVEN PATH:
  const getLogs = async()=>
  {
    try {
      setLoading(true);
      const response = await axiosInstance.get<ILogDto[]>(LOGS_URL); //FROM HERE WE GET ALL THE SYSTEM LOGS INFORMATION FROM BACKEND.
      const {data} = response;   //ONCE WE DESTRUCTURE THE DATA, WE CAN STORE IT IN A STATE:
      setMyLogs(data);
      setLoading(false)
    } catch (error) {
      toast.error("An Error Occurred! Please Contact to Developer - Vivek Chaurasiya");
    }
  }

  //ONCE DONE, USE IT IN USEEFFECT HOOK, TO MANAGE THE REQUEST: 
  useEffect(()=>{
    getLogs();
  },[]);

  if(loading)
  {
    return <div className="w-full">
      <Spinner/>
    </div>
  }
  return (
    <div className="w-full">
      <h1 className="text-center text-xl my-3 font-bold">System Logs</h1>
      <div className="items-stretch w-full">
        <div className="flex justify-around w-full font-semibold text-sm p-2 border-2 gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.12)]">
          <span>No.</span>
          <span>DURATION</span>
          <span>USERS</span>
          <span>DESCRIPTION</span>
        </div>
        {
          myLogs.map((item, index)=>(
            <div className="flex justify-around w-full  p-2 border-2 gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.12)] text-sm" key={index}>
              <span>{index+1}</span>
              <span>{moment(item.createdAt).fromNow().toUpperCase()}</span>
              <span>{item.userName}</span>
              <span>{item.description.toUpperCase()}</span>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default SystemLogsPage