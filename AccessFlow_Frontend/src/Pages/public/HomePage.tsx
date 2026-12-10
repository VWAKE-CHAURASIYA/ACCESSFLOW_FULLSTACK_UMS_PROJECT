//STEP 71: IMPLEMENT HOME PAGE: 

import HeroImgage from '../../images/Gemini_Generated_Image_rmlt95rmlt95rmlt.png'

//HERE WE DON'T HAVE TO PERFORM ANY FUNCTIONALITY, JUST ADD AN UI FOR THE APPLICAITON: 
const HomePage = () => {
  return (
        <div className='w-full h-full  flex justify-center items-center  relative'>
            <img src={HeroImgage} alt="Hero" className='bg-position[50%_30%] bg-cover bg-no-repeat w-full h-[calc(100vh-80px)]  ' />

            {/* HERE I HAVE WRITTEN THE CONTENT FOR THE HERO SECTION:  */}
            <div className='absolute inset-0 top-[20%] left-[10%]'>
               <h1 className='text-xl md:text-7xl font-bold text-[#061C4A]'>Manage Your Users. <br />
               <span className='text-[blue]'>Secure</span> Your Future</h1>
               <hr  className='w-1/3 my-4'/>

               <h2 className=' text-md md:text-2xl text-[#02102C] font-extralight'>A Smarter Way to manage Users, Roles,<br/> Permissions and access.</h2>
               <br />
            
            </div>
        </div>
  )
}

export default HomePage