import { useState } from 'react';
import catImage from '../assets/cat.jpg';

function Profile() {
  const [src, setSrc] = useState('/profile.jpg');

  return (
    <div className="flex items-center justify-center p-4">
      <img
        src={src}
        alt="Nob Makara profile"
        onError={() => setSrc(catImage)}
        className="w-[6rem] h-[6rem] mt-7 object-cover object-top rounded-full border-[6px] border-gray-300 shadow-lg"
      />
    </div>
  );
}

export default Profile;
