//STEP 94: IMPLEMENT THE USERCOUNT CARD COMPONENT: 

import type { IconType } from "react-icons/lib";

interface IProps
{
    count: number;
    role: string;
    icon: IconType;
    color:string;
}

const UserCountCard = ({count, role, icon: Icon, color}: IProps) => {
  return (
    <div className="flex px-1 py-6 justify-between items-center rounded-lg text-white" style={{backgroundColor: color}}>
        <div>
            <h2 className="text-xl">{count}</h2>
            <h2 className="text-xl">{role}</h2>
        </div>
        <div className="text-5xl">{<Icon/>}</div>
    </div>
  )
}

export default UserCountCard