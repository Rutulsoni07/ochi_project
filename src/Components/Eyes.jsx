import React from 'react'

export default function Eyes() {
  return (
    <div className="w-full h-screen overflow-hidden ">
      <div className='relative w-250 h-250 translate-x-50 translate-y-50  bg-cover bg-center bg-[url("https://images.pexels.com/photos/6572964/pexels-photo-6572964.jpeg")]'>
      <div className="absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[100%] w-1/2 h-96 bg-blend-color-burn"></div>
      </div>
    </div>
  );
}
