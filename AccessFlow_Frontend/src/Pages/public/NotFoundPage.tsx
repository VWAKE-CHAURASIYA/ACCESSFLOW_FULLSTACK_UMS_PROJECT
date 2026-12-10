// STEP 75: NOW IMPLEMENTING , NOT FOUND PAGE : 

const NotFoundPage = () => {
  return (
    <div className="w-full  h-[calc(100vh-80px)] flex items-center justify-center">
      <div className="flex flex-col text-white bg-[#03102D] rounded-4xl p-10">
        <h1 className="text-center first-letter:text-5xl  text-3xl">404</h1>
        <h2>PAGE NOT FOUND</h2>
      </div>
    </div>
  )
}

export default NotFoundPage