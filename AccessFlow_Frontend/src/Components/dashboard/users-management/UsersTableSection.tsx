//STEP 96: IMPLEMENTING THE USER TABLE SECTION, TO GET THE USER INFORMATION, AND TO UPDATE ITS ROLE[BY OWNER AND AMDIN ONLY]:

import { useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth.hook";
import { RolesEnum, type IAuthUser } from "../../../types/auth.types";
import moment from "moment";
import Button from "../../general/Button";
import { IsAuthorizedForUpdateRole } from "../../../auth/auth.utils";

interface IProps {
  usersList: IAuthUser[];
}

const UsersTableSection = ({ usersList }: IProps) => {
  // HERE FOR GETING THE USER AND USER ROLE INFORMATION, WE CAN CALL THE CONTEXT API: USEAUTH() HOOK:
  const { user: loggedInUser } = useAuth();
  const navigate = useNavigate();

  //HERE WE CREATE A DYNAMIC CLASS TO DESIGN DIFFERENT COLOR FOR THE DIFFERENT ROLES:
  const RoleClassNameCreator = (Roles: string[]) => {
    let className = "text-white border-3xl rounded-lg px-3 py-1";
    if (Roles.includes(RolesEnum.OWNER)) {
      className += " bg-red-500";
    } else if (Roles.includes(RolesEnum.MANAGER)) {
      className += " bg-blue-500";
    } else if (Roles.includes(RolesEnum.ADMIN)) {
      className += " bg-green-500";
    } else if (Roles.includes(RolesEnum.USER)) {
      className += " bg-yellow-500";
    }
    return className;
  };

  //NOW ONCE DONE, NOW ACCESSING THE DATA USING IAUTHUSER , ANG GET THE ROLES INFOR ALSO, AND ADD A ROLE FOR UPDATE IT:
  return (
    <div>
      <div className="bg-white p-2 rounded-lg">
        <h1 className="text-xl my-2 font-bold text-center">Users Table</h1>
        <div className="text-sm grid grid-cols-4 md:grid-cols-7  gap-4 px-12 my-2 border border-gray -200 hover:bg-gray-200 rounded-md">
          <div>No.</div>
          <div>USER NAME</div>
          <div className="hidden md:block">FIRST NAME</div>
          <div className="hidden md:block">LAST NAME</div>
          <div className="hidden md:block">CREATION TIME</div>
          <div className="flex justify-center">ROLES</div>
          <div>OPERATIONS</div>
        </div>

        {/* NOW HERE I NEED TO GET THE DATA:  */}

        {usersList.map((item, index)=> (
          <div key={index} className="text-sm grid grid-cols-4 md:grid-cols-7 px-12 border border-gray hover:bg-gray-200 rounded-md my-1">
            <div className="flex items-center">{index +1}</div>
            <div className="flex items-center font-semibold">{item.userName}</div>
            <div className="flex items-center hidden md:block">{item.firstName}</div>
            <div className="flex items-center hidden md:block">{item.lastName}</div>
            <div className="flex items-center hidden md:block">{moment(item.createdAt).format('YYYY-MM-DD|HH:mm')}</div>
            <div className="flex items-center">
              <span className={RoleClassNameCreator(item.roles)}> {item.roles.join(",")} </span>
            </div>
           <div className="flex items-center text-sm ml-2">
            <Button varient="primary"
             type="button" label="Update Role" onClick={()=>navigate(`/dashboard/update-role/${item.userName}`)}
            disabled = {!IsAuthorizedForUpdateRole(loggedInUser!.roles[0], item.roles[0])}
            />
           </div>

          </div>
        ))
        }
      </div>
    </div>
  );
};

export default UsersTableSection;
