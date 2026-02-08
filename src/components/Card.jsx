import React from 'react'

const Card = (props) => {
  return (
   <div className='bg-white w-62 h-100 rounded-2xl overflow-hidden '>
      <div className='w-full h-full p-2 relative '>
         <div className='absolute top-4 right-5 cursor-pointer'>
            <i 
             onClick={props.delete}
            className="ri-close-large-fill text-red-600 bg-white w-fit p-1 rounded-2xl"></i>
         </div>
         <img className='h-full object-cover rounded-2xl' src={props.img} alt="" />
         <div className='absolute bottom-1.5  rounded-2xl left-2 right-2 
                py-3  text-white
                 bg-gradient-to-t 
                      from-white/70 via-black/2 to-transparent
                backdrop-blur-xs '>
            <div className='flex flex-col items-center font-bold gap-2 mb-2'>
            <h2 className='text-2xl '>{props.name}</h2>
            <div className='text-center  space-y-2'>
            <h3 className='border py-1 px-2 rounded'>{props.role}</h3>
            <p className='text-sm font-semibold'>{props.description}</p>
            </div>
            </div>
            </div>
        </div>
      </div>
  )
}

export default Card