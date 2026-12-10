//STEP 86: DESIGN AND IMPLEMENT , MYLOGS PAGE INFORMATION: 

import { useEffect, useState } from "react"
import axiosInstance from "../../utils/axiosInstance";
import { MY_LOGS_URL } from "../../utils/globalConfig";
import toast from "react-hot-toast";
import Spinner from "../../Components/general/Spinner";
import type { ILogDto } from "../../types/log.types";
import moment from "moment";

const MyLogsPage = () => {
  //HERE I WANT TO STORE THE LOGS INFORAMTION SO WE CREATE A STATE TO STORE THE VALUE , ALSO A LOADING STATE: 
  const [myLogs, setMyLogs] = useState<ILogDto[]>([]) //HERE WE NEED TO GET THESE INFO USIGN ILOGDTO
  const [loading, setLoading] = useState<boolean>(false);

  //HERE WE CREATE A METHOD, THAT CALLS THE BACKEND, TO GET THE MYLOGS INFO USING ILOGDTO: 
  const getLogs = async()=>{
    try {
      setLoading(true);
      const response = await axiosInstance.get<ILogDto[]>(MY_LOGS_URL);   //ACCESS THIS URL TO GET THE LOGS INFO
      const {data} = response;
      setMyLogs(data);
      setLoading(false);
    } catch (error) {
  toast.error("An Error Occurred! Please Contact to Developer Vivek Chaurasiya");
    }
  }

  //CALLING IT INSIDE THE USEEFFECT HOOK, AS IT DEALS WITH EXTERNAL RESOURCES LIKE FETCHING API'S: 
  useEffect(()=>
  {
    getLogs();
  },[]);

  //NOW APPLYING LOADING CONDITION: 
  if(loading)
  {
    return <div className="w-full">
      <Spinner/>
    </div>
  }

  //NOW WE PRINT THE LOGS DATA HERE: 
  return (
    <>
    <div className="w-full">
      <h1 className="text-center text-xl my-3 font-bold">My Logs</h1>
      <div className="items-stretch w-full">
        <div className="flex justify-around w-full font-semibold  p-2 border-2 gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.12)] text-sm">
          <span>No.</span>
          <span>DURATION</span>
          <span>USERS</span>
          <span>DESCRIPTION</span>
        </div>
        {/* NOW I NEED TO PUT THE VALUE USING MAP METHOD:  */}
        {
          myLogs.map((item, index)=>
          (
             <div key={index} className="flex justify-around w-full  p-2 border-2 gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.12)] text-sm">
              <span>{index+1}</span>
              <span>{moment(item.createdAt).fromNow().toUpperCase()}</span>
              <span>{item.userName}</span>
              <span>{item.description.toUpperCase()}</span>
             </div>
          ))
        }
      </div>
    </div>
    </>
  )
}

export default MyLogsPage