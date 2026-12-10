//STEP 92: NOW CREATING A FOLDER'USER-MANAGEMENT' AND CREATE A FILE BY IMPLEMENTING LATEST USER SECTIONS:

import moment from "moment";
import type { IAuthUser } from "../../../types/auth.types";

interface IProps {
  usersList: IAuthUser[]; //GETTING THE USERLIST
}

const LatestUsersSection = ({ usersList }: IProps) => {
  const selectedUsers = usersList.sort((a, b) => {
    if (a.createdAt < b.createdAt) {
      return 1;
    } else return -1;
  });

  return (
    <div>
      <h1 className="font-bold text-xl text-center py-2 my-2 px-2 mx-2">Latest Users</h1>
      {selectedUsers.slice(0, 7).map((items) => (
        <div className="shadow-[0_4px_20px_rgba(0,0,0,0.12)] mx-2">
          <div className="flex justify-between px-2 py-2">
            <span className="text-sm">UserName: {items.userName}</span>
            <span className="text-sm">{moment(items.createdAt).fromNow()}</span>
          </div>
          <h6 className="mx-2 mb-3 text-sm">
            {items.firstName} {items.lastName}
          </h6>
        </div>
      ))}
    </div>
  );
};

export default LatestUsersSection;
