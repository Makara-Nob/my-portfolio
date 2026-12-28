import { useState } from 'react';
import catImage from '../assets/cat.jpg';

function Profile() {
  const [src, setSrc] = useState('/profile.jpg');

  return (
    <div className="flex items-center justify-center p-2 sm:p-4">
      <img
        src={src}
        alt="Nob Makara profile"
        onError={() => setSrc(catImage)}
        className="w-20 h-20 sm:w-[6rem] sm:h-[6rem] mt-3 sm:mt-7 object-cover object-top rounded-full border-4 sm:border-[6px] border-gray-300 shadow-lg"
      />
    </div>
  );
}

export default Profile;
