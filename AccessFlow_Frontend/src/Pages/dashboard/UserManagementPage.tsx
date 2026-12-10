// STEP 97: AFTER CREATING  A USERCOUNTCARD, USERCOUTNTSECTION, AND USERTABLESECTION, NOW FINALLY, WE NEED TO CREATE A UMS COMPONENT PAGE:

import { useEffect, useState } from "react";
import type { IAuthUser } from "../../types/auth.types";
import axiosInstance from "../../utils/axiosInstance";
import { USERS_LIST_URL } from "../../utils/globalConfig";
import toast from "react-hot-toast";
import Spinner from "../../Components/general/Spinner";
import UserCountSection from "../../Components/dashboard/users-management/UserCountSection";
import UserChartSection from "../../Components/dashboard/users-management/UserChartSection";
import LatestUsersSection from "../../Components/dashboard/users-management/LatestUsersSection";
import UsersTableSection from "../../Components/dashboard/users-management/UsersTableSection";

const UserManagementPage = () => {
  const [users, setUsers] = useState<IAuthUser[]>([]); //HERE WE TAKE THE LIST OF THE USER INFORM, & WANT TO USE IT INSIDE STATES.
  const [loading, setLoading] = useState<boolean>(false);

  const getUsersList = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get<IAuthUser[]>(USERS_LIST_URL); //HERE I GET THE NAMES OF THE UESR LIST.
      const { data } = response;
      setUsers(data); //THE USER NAME AS 'DATA' WILL BE STORED IN THE STATE.
      setLoading(false);
    } catch (error) {
      toast.error(
        "An Error Occurred! Please Contact to Developer 'Vivek Chaurasiya' ",
      );
      setLoading(false);
    }
  };

  //WE USE USEEFFECT HOOK, AS IT USED TO DEAL WITH THE SIDE EFFECTS THAT APPEARS WHEN ACCESSING EXTERANL RESOUCES LIKE FETCHING APIS.
  useEffect(() => {
    getUsersList();
  }, []);

  //THEN VALIDATION FOR LOAIDNG:
  if (loading) {
    return (
      <div className="w-full flex justify-center items-center">
        <Spinner />
      </div>
    );
  }

  //NOW  WE NEED TO CREATE THE FINAL-> USERM MANAGEMENT PAGE, USING THE PREVIOS COMPONENT, WHICH WE DEFINED HERE:
  return (
    <div className="mx-auto">
      <h1 className=" text-xl text-center py-1 my-1 font-bold ">
        USER MANAGEMENT PAGE
      </h1>
      <UserCountSection UserList={users} />{" "}
      {/* PASSING THE 'USERS' TO USERCOUNTSECITON VIA USERLIST PROPS:  */}
      {/* NOW , WE NEED TO DEFINED THOSE TWO COMPONENT, THATT WE DESINGED: USERCHARTSECITON AND LATESTUSERSECTION, BY PASSING THE GIVEN USER ITNOT IT.. */}
      <div className="grid grid-cols-1 gap-2 md:grid-cols-4 items-start">
        <div className="md:col-span-3">
        <UserChartSection usersList={users} />
        </div>
        <div className="md: col-span-1">
        <LatestUsersSection usersList={users} />
        </div>
      </div>
      {/* AFTER THIS WE WANT TO SHOW USERS TABLE INFORMATION TO UPDATE:  */}
      <UsersTableSection usersList={users} />
    </div>
  );
};

export default UserManagementPage;
