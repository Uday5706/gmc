import React from 'react'

const page = () => {
  return (<>
    <div className='flex justify-center flex-col items-center text-white h-[44vh] gap-4'>
      <div className='flex gap-2 justify-center items-center font-bold text-3xl'>
        Buy Me a Coffee
        <span className='h-[5.5rem] items-start'><img className='self-start' src='/coffee.gif' width={70} alt=""></img></span>
      </div>
      <p>
        A crowdfunding platform for creators. Get funded by your fans and followers. Start now!
      </p>
      <p>
        A place where your fans can buy you a coffee. Unleash the power of your fans and get your projects funded.
      </p>
      <div className='my-2 flex gap-2'>
        <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Start Here</button>
        <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Read More</button>
      </div>
    </div>
    <div className="bg-white h-1 opacity-10"></div>
    <div className='text-white container mx-auto py-32'>
      <h1 className='text-2xl font-bold text-center mb-14'> Your Fans can buy you a Coffee</h1>
      <div className='flex gap-5 justify-between'>
        <div className='item space-y-3 flex flex-col items-center justify-center'>
          <img className='bg-slate-400 rounded-full p-2 text-black' width={88} src="/man.gif" alt="" />
          <p className='font-bold'>Fans want to help</p>
          <p className='text-center'>Your fans are available to support you</p>
        </div>
        <div className='item space-y-3 flex flex-col items-center justify-center'>
          <img className='bg-slate-400 rounded-full p-2 text-black' width={88} src="/coin.gif" alt="" />
          <p className='font-bold'>Fans want to contribute</p>
          <p className='text-center'>Your fans are willing to contribute financially</p>
        </div>
        <div className='item space-y-3 flex flex-col items-center justify-center'>
          <img className='bg-slate-400 rounded-full p-2 text-black' width={88} src="/group.gif" alt="" />
          <p className='font-bold'>Fans want to collaborate</p>
          <p className='text-center'>Your fans are ready to collaborate with you</p>
        </div>
      </div>
    </div>
    <div className="bg-white h-1 opacity-10"></div>
    <div className='text-white container mx-auto py-32'>
      <h1 className='text-2xl font-bold text-center mb-14'>Learn more about me</h1>
      <div className='flex gap-5 justify-between'>
        <div className='item space-y-3 flex flex-col items-center justify-center'>
          <img className='bg-slate-400 rounded-full p-2 text-black ' width={88} src="/man.gif" alt="" />
          <p className='font-bold'>Tech Enthusiastic</p>
          <p className='text-center'>Ready to learn any tech</p>
        </div>
        <div className='item space-y-3 flex flex-col items-center justify-center'>
            <div className='bg-slate-400 flex justify-center rounded-full p-2 w-[90px] h-[90px]'>
              <img
              src="/pencil.gif"
              width={68}
            />
            </div>
          <p className='font-bold'>College Student</p>
          <p className='text-center'>Currently studying at Delhi Technological University</p>
        </div>
        <div className='item space-y-3 flex flex-col items-center justify-center'>
          <img className='bg-slate-400 rounded-full p-2 text-black' width={88} src="/group.gif" alt="" />
          <p className='font-bold'>Happy Connections</p>
          <p className='text-center'>Open to Connect & chat</p>
        </div>
      </div>
    </div>
    <div className='text-white container mx-auto pb-32 pt-14 flex flex-col items-center justify-center'>
      <h2 className='text-3xl font-bold text-center mb-14'>It's Me</h2>
      <iframe 
      className="rounded-[10px]" 
      width="910" 
      height="515" 
      src="https://www.youtube.com/embed/5VuIGwtrTbA?rel=0" title="American Dragon: Jake Long - Intro (हिन्दी/Hindi)" 
      frameBorder="0" 
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen autoPlay></iframe>
    </div>
  </>)
}

export default page
