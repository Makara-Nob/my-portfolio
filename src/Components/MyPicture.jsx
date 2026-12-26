import React from 'react';
import Mypic from '../assets/Mypic.jpg';

function MyPicture() {
  return (
    <div className='flex justify-center items-center'>
      <img 
        src={Mypic} 
        alt="Makara picture" 
        className='mt-6 mb-4 w-60 sm:w-72 md:w-80 lg:w-96 rounded-3xl object-cover shadow-lg'
        loading="lazy"
      />
    </div>
  );
}

export default MyPicture;
