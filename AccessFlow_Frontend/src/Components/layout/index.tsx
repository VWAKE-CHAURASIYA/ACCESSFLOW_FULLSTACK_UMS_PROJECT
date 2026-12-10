//STEP 67: HERE WE CREATE THE LAYOUT FOR THE WEBPAGE:

import { Outlet, useLocation } from "react-router-dom";
import useAuth from "../../hooks/useAuth.hook";
import Sidebar from "./Sidebar";
import Header from "./Header";

const Layout = () => {
  const { isAuthenticated } = useAuth();
  const { pathname } = useLocation();

  console.log(pathname);

  //CREATING A HELPER FUNCTION, WHERE WE CHECK WEATHER IT IS AUNTICATED OR NOT WITH THE PATH:
  const sideBarRenderer = () => {
    if (isAuthenticated && pathname.toLowerCase().startsWith("/dashboard")) {
      return <Sidebar />;
    }
    return null;
  };

  //HERE WE DESIGN OUT LAOUT:
  return (
    <div>
      <Header />
      {/* USING OUTLET, WE RENDER ALL THE ROUTES THAT ARE INSIDE OF THIS LAYOUT.  */}
      <div className="flex">
        {sideBarRenderer()}
        <Outlet /> {/* IT IS USED TO SHOW DYNAMIC CONTENT. [ALL OF THE ROUTES ARE DYNAMICALLY SHOWS HERE SUIGN INDEX.TSX OF ROUTES INSIDE THE LAYOUT CHILDREN]  */}
      </div>
    </div>
  );
};

export default Layout;
