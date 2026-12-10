// STEP : 77: CREATINGA  PAGE ACCESS FOLDER THEN FILE TEMPLATE:  PageAccessTemplate component is a reusable component for displaying a page based on the user's role, such as Admin, Manager, or User.:
import type { ReactNode } from "react"
import type { IconType } from "react-icons/lib"

interface IProps{
  role: string, 
  icon: IconType,
  color: string,
  children?: ReactNode, 
}  //WE GET THESE DATA, BASED ON OUR LOGIN INFO...

const PageAccessTemplate = ({role, icon:Icon, color, children}: IProps) => {
  return (
    <div className="w-full h-full ">
      <section>
        {/* HERE WE USE ICON, FOR DIFFERENT DIRRENT ROLE, THAT DENOTE ROLE BASED PAGE, WE SET THE ICON , BY CREATING SPECIFIC USER PAGE, AND DEFINED THE ICON THERE BY CALLING THIS COMPONENT.  */}
        <div>{<Icon className="text-9xl mx-auto my-5" color={color}/>}</div>

        <div>
          <h2 className="text-center text-2xl mx-5">This is {role} Page</h2>   
          <h2 className="text-center text-1xl mx-5">You must have {role} access to see this page.</h2>
        </div>
      </section>

      {/* HERE WE RENDER THEIR ROLE BASED INFORMATION:  */}
      <section>{children}</section>
    </div>
  )
}

export default PageAccessTemplate