//STEP 95: NOW IMPLEMENT THE USER-COUNT SECTION USING USERCOUNTCARD[STEP 94] COMPONENT, WITH THE HELP OF THAT WE CREATE A CARD FOR EACH AND EVERY ROLES:

import { FaUser, FaUserCog, FaUserShield, FaUserTie } from "react-icons/fa";
import { RolesEnum, type IAuthUser } from "../../../types/auth.types";
import UserCountCard from "./UserCountCard";

//HERE I NEED TO DEFINE THE PROPS , WHICH I NEED TO USE HERE:

interface IProps {
  UserList: IAuthUser[]; //THIS CONTIANS ALL THE INFORMATION FOR THE USER.
}

const UserCountSection = ({UserList} : IProps) => {
  //INSIDE THE COMPONENT, I NEED TO DEFINE THE 'COUNT' FOR THE PERSOONS AS PER THE ROLES, AND ALSO I NEED TO DEFINE THE VALUES WITH THE HELP OF USER-COUNT-CARD COMPONENTS:

  let owner = 0;
  let admin = 0;
  let manager = 0;
  let user = 0;

  //USING FOREACH LOOP , I CAN TRAVERSE INSIDE THE IAUTHUSER, THAT CONTAINS ALL THE USER-INFO, BY WHICH I CAN ACCESS THE ROLES, FOR AL THE USER, AND MAKE A COUNT FOR THE SPECIFIC ROLE: 
  UserList.forEach((item)=>{
    if(item.roles.includes(RolesEnum.OWNER))
    {
        owner++;
    }
    else if(item.roles.includes(RolesEnum.ADMIN))
    {
        admin++;
    }
    else if(item.roles.includes(RolesEnum.MANAGER))
    {
        manager++;
    }
    else {
        user++;
    }
  }); 



  //NOW CREATING A LIST OF OBJECT, TAHT CONTAINS ALL THE UESR-INFORMATION: 
  const userCountData = [
    {count:owner, role: RolesEnum.OWNER, icon: FaUserCog, Color: "red"},
    {count:admin, role: RolesEnum.ADMIN, icon: FaUserShield, Color: "green"},
    {count:manager, role: RolesEnum.MANAGER, icon: FaUserTie, Color: "#2B7FFF"},
    {count:user, role: RolesEnum.USER, icon: FaUser, Color: "#F0B100"},
  ];


  //NOW GIVING THE USER INFO: 
  return <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mx-2">
{
    //HERE WITHE THE HELP OF USERCOUNT CART, DESIGN THE CARD: 
  userCountData.map((item, index)=>
  (
    <UserCountCard key={index} count={item.count} role={item.role} color={item.Color} icon={item.icon} />
  ))
}
  </div>;
};

export default UserCountSection;
