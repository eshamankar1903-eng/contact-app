import React from 'react'

const NotFoundContact = () => {
  return (
    <div className='h-[80vh] justify-center items-center flex gap-4'>
       <div>
         <img src="/contact.png" alt="" />
       </div>
        <h3 className='text-white text-2xl font-semibold'>Contact not Found</h3>
    </div>
  )
}

export default NotFoundContact