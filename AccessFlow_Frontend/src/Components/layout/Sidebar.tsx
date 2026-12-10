//STEP 66: CREATING A SIDEBAR FOR THE UI:

import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth.hook";
import { CiUser } from "react-icons/ci";
import Button from "../general/Button";
import { PATH_DASHBOARD } from "../../routes/paths";
import { useState } from "react";
import { FiMenu} from "react-icons/fi";

const Sidebar = () => {
  const { user } = useAuth(); //DESTRUCTURE THE USER
  const navigate = useNavigate();

  //CRATE AN STATE TO HANDLE HAMBARS FOR THE MOBILE SCREENS: 
  const [IsOpen, setIsOpen]= useState(false);

  //CREATED A HELPER FUCNTION TO HANDLE 'KEY'
  const handleClick = (url: string) => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    navigate(url);


    //CLOSE THE SIDEBAR AFTER  SELECTING A PAGE: 
    setIsOpen(false);
  };

  //RETURN THE BODY OF THE COMPONENT:
  return (
    // HERE I WANT TO CREATE 'A HAMBAR ICON' FOR THE MOBILE SCREEN SO THAT WHEN WE CLICK THEN ONLY WE ACCESS THIS SIDE BAR:
    // HERE WE FIRST CREATE THE HAMBAR BUTTON:
    <>
   <button
        onClick={() => setIsOpen(true)}
        className="fixed top-15 right-4 z-50 text-xl text-purple-700 md:hidden"
        aria-label="Open sidebar"
      >
        <FiMenu />
    </button>


      {/* BACKGROUND OVERLAY - MOBILE ONLY */}
      {IsOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

   <aside
  className={`
    fixed top-0 left-0 z-50
    min-h-dvh w-64 shrink-0
    bg-purple-500
    flex flex-col justify-center items-center gap-3 p-3
    overflow-y-auto
    transition-transform duration-300
    ${IsOpen ? "translate-x-0" : "-translate-x-full"}
    md:sticky md:top-20 md:min-h-[calc(100dvh-80px)]
    md:w-64 md:translate-x-0 z-10
  `}
>
        <div className="flex flex-col">
          <CiUser className="text-blue text-4xl border border-2 rounded-full p-1 mx-auto" />
          <h4 className="mb-5">
            {user?.firstName.toUpperCase()} {user?.lastName.toUpperCase()}
          </h4>
        </div>

        <Button
          label="User Management"
          onClick={() => handleClick(PATH_DASHBOARD.userManagement)}
          type="button"
          varient="secondary"
        />

        <Button
          label="Send Message"
          onClick={() => handleClick(PATH_DASHBOARD.sendMessage)}
          type="button"
          varient="secondary"
        />

        <Button
          label="Inbox"
          onClick={() => handleClick(PATH_DASHBOARD.inbox)}
          type="button"
          varient="secondary"
        />

        <Button
          label="All Messages"
          onClick={() => handleClick(PATH_DASHBOARD.allMessages)}
          type="button"
          varient="secondary"
        />

        <Button
          label="All Logs"
          onClick={() => handleClick(PATH_DASHBOARD.systemLogs)}
          type="button"
          varient="secondary"
        />

        <Button
          label="My Logs"
          onClick={() => handleClick(PATH_DASHBOARD.myLogs)}
          type="button"
          varient="secondary"
        />

        <hr />

        <Button
          label="Owner Page"
          onClick={() => handleClick(PATH_DASHBOARD.owner)}
          type="button"
          varient="secondary"
        />

        <Button
          label="Admin Page"
          onClick={() => handleClick(PATH_DASHBOARD.admin)}
          type="button"
          varient="secondary"
        />

        <Button
          label="Manager Page"
          onClick={() => handleClick(PATH_DASHBOARD.manager)}
          type="button"
          varient="secondary"
        />

        <Button
          label="User Page"
          onClick={() => handleClick(PATH_DASHBOARD.user)}
          type="button"
          varient="secondary"
        />
      </aside>
    </>
  );
};

export default Sidebar;
