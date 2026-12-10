//STEP 78: CREATING A DASHBOARD PAGE, ONCE LOGIN IS DONE: 

import {BsGlobeAmericas} from "react-icons/bs"

import PageAccessTemplate from "../../Components/dashboard/page-access/PageAccessTemplate"
// import Spinner from "../../Components/general/Spinner"

const DashboardPage = () => {
  return (
    <div className=" mx-auto">
      <PageAccessTemplate role="dashboard" color="#000" icon={BsGlobeAmericas}>
        <div className="text-xl space-y-1 ml-5">
             <p className="text-sm mt-5">Dashboard Access Can Be Either: </p>
             <p className="text-sm">Owner</p>
             <p className="text-sm">Manager</p>
             <p className="text-sm">Admin</p>
             <p className="text-sm">User</p>
        </div>
      </PageAccessTemplate>
      {/* <Spinner/> */}
    </div>
  )
}

export default DashboardPage