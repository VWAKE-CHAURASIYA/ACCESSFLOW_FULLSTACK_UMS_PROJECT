//STEP 82: IMPLEMENTING A MANAGER PAGE: 

import PageAccessTemplate from '../../Components/dashboard/page-access/PageAccessTemplate';
import {FaUserCog} from 'react-icons/fa';

const OwnerPage = () => {
  return (
    <div className='mx-auto'>
        <PageAccessTemplate color="#3b3549" icon={FaUserCog} role="Owner"/>
    </div>
  )
}

export default OwnerPage

//STEP 83:SO THESE ALL THE BUSINESS LOGICS WHICH WE NEED TO ACCESS, AND THESE COMING FORM THE UTILS.AUTH FILE, WHERE WE DEFINED THE ROLE IN THE ARRAY FORMAT, THIS WILL DECIDE, WHCIH USER HAVE ACCESS TO USE THE PREVILLAGE, NOW  TEST ALL PAGES. 