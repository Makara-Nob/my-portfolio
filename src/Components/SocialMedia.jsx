import React from "react";
import { FaFacebookF, FaGithub, FaLinkedinIn, FaTelegramPlane } from "react-icons/fa";
import { SiUpwork } from "react-icons/si";

const style = "relative z-10 text-gray-900 transition-all duration-300 group-hover:text-white size-5 sm:size-6";

const socialMedias = [
  {
    link: 'https://web.facebook.com/heang.makara.583/',
    icons: <FaFacebookF className={style} />,
    color: 'bg-blue-500'
  },
  {
    link: 'https://www.linkedin.com/in/nob-makara-2a5957250/',
    icons: <FaLinkedinIn className={style} />,
    color: 'bg-blue-700'
  },
  {
    link: 'https://github.com/Makara-Nob',
    icons: <FaGithub className={style} />,
    color: 'bg-gray-800'
  },
  {
    link: 'https://www.upwork.com/freelancers/~018438a0d09bcc7c49?mp_source=share',
    icons: <SiUpwork className={style} />,
    color: 'bg-black',
    title: 'Upwork'
  },
  {
    link: 'https://t.me/+85512573854',
    icons: <FaTelegramPlane className={style} />,
    color: 'bg-[#229ED9]',
    title: 'Telegram (+855 12 573 854)'
  },
]

function SocialButtons() {
  return (
    <div className="w-full h-auto py-6 sm:py-12 flex items-center justify-center gap-2.5 sm:gap-3 flex-wrap">
      {socialMedias.map((media, id) => (
        <a
          key={id}
          href={media.link}
          target="_blank"
          rel="noopener noreferrer"
          title={media.title}
          aria-label={media.title}
        >
          <button className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center relative overflow-hidden rounded-full bg-[#ffffff61] shadow-md shadow-slate-600 group transition-all duration-300">
            {media.icons}
            <div className={`absolute top-full left-0 w-full h-full rounded-full ${media.color} z-0 transition-all duration-500 group-hover:top-0`}></div>
          </button>
        </a>
      ))}
    </div>
  );
}

export default SocialButtons;
