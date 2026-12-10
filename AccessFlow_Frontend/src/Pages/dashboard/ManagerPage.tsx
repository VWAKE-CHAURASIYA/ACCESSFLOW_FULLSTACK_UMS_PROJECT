//STEP 80: DESIGN AND  IMPLEMENTING A MANAGER PAGE: 
import PageAccessTemplate from '../../Components/dashboard/page-access/PageAccessTemplate';
import {FaUserTie} from 'react-icons/fa';

const ManagerPage = () => {
  return (
    <div className='mx-auto'>
        <PageAccessTemplate color="#0B96BC" icon={FaUserTie} role="Manager"/>
    </div>
  )
}

export default ManagerPage