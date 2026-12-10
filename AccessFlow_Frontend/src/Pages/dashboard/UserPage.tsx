//STEP 79: NOW IMPLEMENTING A USER PAGE, WITH THE REUABLE TEMPLATE LIKE PAGEACCESSTEMPLATE: 
import { FaUser } from 'react-icons/fa';
import PageAccessTemplate from '../../Components/dashboard/page-access/PageAccessTemplate';

const UserPage = () => {
  return (
    <div className='mx-auto'>
      {/* WE MUST HAVE TO PASS ALL THE INTERFACE PROPERTY, THEN ERRORS GOES:  */}
      <PageAccessTemplate role='User' icon={FaUser} color='#FEC223'/>
    </div>
  )
}

export default UserPage