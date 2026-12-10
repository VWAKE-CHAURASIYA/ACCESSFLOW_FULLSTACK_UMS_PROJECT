//STEP 44: CREATE ALL PAGES OF DASHBOARD AND PUBLIC FOLDER FILES: 

//STEP 81: IMPLEMENTING A ADMIN PAGE: 
import PageAccessTemplate from '../../Components/dashboard/page-access/PageAccessTemplate';
import {FaUserShield} from 'react-icons/fa';

const AdminPage = () => {
  return (
    <div className='mx-auto'>
        <PageAccessTemplate color="#9333EA" icon={FaUserShield} role="Admin"/>
    </div>
  )
}

export default AdminPage;