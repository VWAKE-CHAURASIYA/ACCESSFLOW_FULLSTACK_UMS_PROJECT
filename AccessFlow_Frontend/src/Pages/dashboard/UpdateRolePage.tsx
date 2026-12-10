// STEP 98: CREATING AN UPDATE ROLE PAGE, SO THAT ADMIN OR OWNER , WHEN CLICK ON UPDATE ROLE, THEY CAN CHANGE THEIR ROLES:

import { useNavigate, useParams } from "react-router-dom";
import useAuth from "../../hooks/useAuth.hook";
import { useState } from "react";
import axiosInstance from "../../utils/axiosInstance";
import { UPDATE_ROLE_URL, USERS_LIST_URL } from "../../utils/globalConfig";
import {
  allowedRolesForUpdateArray,
  IsAuthorizedForUpdateRole,
} from "../../auth/auth.utils";
import toast from "react-hot-toast";
import { PATH_DASHBOARD } from "../../routes/paths";
import type { IAuthUser, IUpdateRoleDto } from "../../types/auth.types";
import Button from "../../Components/general/Button";

const UpdateRolePage = () => {
  const { user: loggedInUser } = useAuth(); //GETTING THE INFO ABOUT CURRENT LOGGEDIN USER.
  const { userName } = useParams(); //USING REACTROUTERDOM - USEPARAMS, WE CAN EXTRACT THE USERNAME.
  const [user, setUser] = useState<IAuthUser>(); //GET THE USER INFORMATION..
  const [role, setRole] = useState<string>(); //TO STORE THE ROLE
  const [loading, setLoading] = useState<boolean>(false);
  const [postLoading, setPostLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  //AS HERE FIRST WE NEED OT GET THE USER INFORAMITON RESULT BASED ON THE GIVEN USERNAME, THEN WE NEED TO DEFINE THE POST BASED. UPDATE FUNCTIONALITY.

  //GET USER BY USERNAME:
  const getUserByUserName = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get<IAuthUser>(
        `${USERS_LIST_URL}/${userName}`,
      );
      const { data } = response;

      //NOW WE CAN PERFORM THE SIMPLE BUSINESS LOGIC VALIDATION:
      if (!IsAuthorizedForUpdateRole(loggedInUser!.roles[0], data.roles[0])) {
        setLoading(false);
        toast.error("You are not allowed to Change the Role of the User..");
        navigate(PATH_DASHBOARD.userManagement);
      } else {
        //WE SET THE USER TO THE DATA:
        setUser(data);
        setRole(data?.roles[0]);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      const err = error as { data: string; status: number };
      const { status } = err; //destruct the status:
      if (status === 404) {
        toast.error("UserName Not Found!");
      } else {
        toast.error(
          "An Error Occurred! Please Contact to Developer 'Vivek Chaursiya'",
        );
      }
      navigate(PATH_DASHBOARD.userManagement);
    }
  };

  //AFTER UPDATING, NOW CREATING A UPDATE RESULT:
  const updateRole = async () => {
    try {
      setPostLoading(true);
      if (!role || !userName) return;
      const updatedData: IUpdateRoleDto = {
        newRole: role,
        userName,
      };
      await axiosInstance.post(UPDATE_ROLE_URL, updatedData);
      setPostLoading(false);
      toast.success("Role Updated Successfully..");
      navigate(PATH_DASHBOARD.dashboard);
    } catch (error) {
      const err = error as { data: string; status: number };
      const { status } = err;
      if (status === 403) {
        toast.error("You are Not ALLowed to Change the Role of User");
      } else {
        toast.error(
          "An Error Occrred! Please Contact to Developer 'Vivek Chaurasiya' ",
        );
      }
      navigate(PATH_DASHBOARD.dashboard);
    }
  };

  return (
    <div className="w-2/4 mx-auto my-15 bg-white shadow-lg p-4">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold text-center">Updated Role</h1>
        <div className="border border-dashed rounded-md border-purple-300">
          <h4>
            UserName: <span className="text-blue-500">{userName}</span>
          </h4>
        </div>
        <div className="border border-dashed rounded-md">
          <h4>
            Current Role:{" "}
            <span className="text-pink-700">
              {user?.roles[0] ?? "No Role Assigned"}
            </span>
          </h4>
        </div>

        <h4 className="text-xl font-bold">New Role:</h4>

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          {allowedRolesForUpdateArray(loggedInUser).map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <div className="grid grid-cols-2 gap-4 mt-12">
          <Button
            varient="secondary"
            type="button"
            onClick={() => navigate(PATH_DASHBOARD.dashboard)}
            label="Cancel"
          />
          <Button
            varient="primary"
            type="button"
            onClick={() => updateRole()}
            label="Update"
            loading={postLoading}
          />
        </div>
      </div>
    </div>
  );
};

export default UpdateRolePage;

//STEP 99: TEST THE APPLICATION AND NOW OUR BACKEND PROJECT PART IS DONE, NOW WE HAVE TO DO ONLY SECURITY BASED CONFIGURATION, THAT IS IGNORED BY GITIGNORE... SIMILARY WE DO IT FOR BACKEND SO GO TO BACKEND, AND PERFORM THE SECURITY FOR : DATABASE CONNECTION, JWT SECRET KEY, AUDIENCE AND ISSUER. AND DO SOME CONFIGURATON ON PROGRAM.CS FILES>
