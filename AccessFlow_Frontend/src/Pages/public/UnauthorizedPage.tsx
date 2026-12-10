// STEP 76: DESIGN THE  UNAUTHORIZED PAGE : 


const UnauthorizedPage = () => {
  return (
    <div className="w-full  h-[calc(100vh-80px)] flex items-center justify-center">
      <div className="flex flex-col text-white bg-[#03102D] rounded-4xl p-8">
        <h1 className="text-center first-letter:text-3xl  text-xl">UNAUTHORIZED</h1>
        <h2 className="text-md">YOU ARE NOT ALLOWED TO ACCESS THIS RESOURCE</h2>
      </div>
    </div>
  )
}

export default UnauthorizedPage