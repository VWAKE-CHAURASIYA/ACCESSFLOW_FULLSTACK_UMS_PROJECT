//STEP 65: NOW CREATING A LAYOUT FOR DESIGING THE HEADER:

import { useNavigate } from "react-router-dom";
// import { AiOutlineHome } from "react-icons/ai";
import useAuth from "../../hooks/useAuth.hook";
import Button from "../general/Button";
import { FiLock, FiUnlock } from "react-icons/fi";
import { PATH_DASHBOARD, PATH_PUBLIC } from "../../routes/paths";
import BrandLogo from "../../images/AccessFlow_Logo.png"

const Header = () => {
  const { isAuthenticated, isAuthLoading, logout, user } = useAuth();
  const navigate = useNavigate();

  //CREATING A HELPER FUNCTION :
  const userRolesLabelCreator = () => {
    if (user) {
      let result = "";
      user.roles.forEach((role, index) => {
        result += role;
        if (index < user.roles.length - 1) {
          result += ", ";
        }
      });
      return result;
    }
    return "--"
  };

  return (
    <div className="sticky top-0 left-0 flex justify-between items-center bg-[#f0ecf7] h-12 px-2 py-10 z-20">
      {/* LEFT PART  */}
      <div className="flex items-center gap-4">
        <div className="logo h-auto w-40 cursor-pointer" onClick={()=>navigate("/")}>
          <img src={BrandLogo} alt={BrandLogo} className="h-full w-full" />
        </div>
        {/* <AiOutlineHome
          className="w-8 h-8 text-purple-500 hover:text-purple-700 cursor-pointer"
          onClick={() => navigate("/")}
        /> */}

        <div className="hidden md:flex gap-3 ">
          <h1 className="gap-1 ">AuthLoading: {isAuthLoading ? "True" : "--"}</h1>
          <h1 className="flex item-center justify-center gap-1">
            Auth:
            {isAuthenticated ? (
              <FiUnlock className="text-green-800 m-1" />
            ) : (
              <FiLock className="text-red-800 m-1" />
            )}
          </h1>
          <h1 className="gap-1">UserName: {user ? user.userName : "--"}</h1>
          <h1 className="gap-1">UserRoles : {userRolesLabelCreator()}</h1>
        </div>
      </div>

      {/* RIGHT PART:  */}
      <div>
        {isAuthenticated ? (
          <div className="flex gap-2">
            <Button
              label="Dashboard"
              onClick={() => navigate(PATH_DASHBOARD.dashboard)}
              type="button"
              varient="light"
            />

            <Button
              label="Logout"
              onClick={logout}
              type="button"
              varient="light"
            />
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Button
              label="Register"
              onClick={() => navigate(PATH_PUBLIC.register)}
              type="button"
              varient="light"
            />
            <Button
              label="Login"
              onClick={() => navigate(PATH_PUBLIC.login)}
              type="button"
              varient="light"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
