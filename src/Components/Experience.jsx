import React from 'react';
import RobotCar from '../assets/RobotCar.png';
import ShoppingCart from '../assets/ShoppingCart.png';
import MobilePhoneShop from '../assets/MobilePhoneShop.png';

const Icon = 'size-7';

const experiences = [
    {
        title: 'Shopping Cart System',
        date: `Personal Project | November 2023`,
        icons: <img src={ShoppingCart} alt="ShoppingCart" className={Icon} />,
        description: `Gained experience in Spring Boot, PostgreSQL, and JWT security. Improved API design, role-based access control, and containerization with Docker.`
    },
    {
        title: 'Mobile Phone Shop System',
        date: `Personal Project | Dec 2023`,
        icons: <img src={MobilePhoneShop} alt="MobilePhoneShop" className={Icon} />,
        description: `Enhanced backend skills in CRUD, pagination, and reporting. Strengthened security with role-based access and improved testing practices.`
    },
    {
        title: 'Obstacle-Avoiding Robot',
        date: `University Project, Rupp | 2023`,
        icons: <img src={RobotCar} alt="RobotCar" className={Icon} />,
        description: `Developed teamwork, problem-solving, and debugging skills. Gained hands-on experience in motor control, sensors, and project presentations.`
    }
];

function Experience() {
    return (
        <div className="max-w-2xl mx-auto p-6">
            <div className="relative border-l-[6px] border-solid border-gray-300 pl-6">
                {experiences.map((exp, id) => (
                    <div key={id} className="mb-8 relative">
                        <div className="absolute left-[-46px] top-0">
                            <div className="flex items-center justify-center w-10 h-10 border-[2px] border-gray-300 bg-gray-300 rounded-full">
                                {exp.icons}
                            </div>
                        </div>
                        <div className="ml-6 bg-slate-950 border-solid border-[3px] border-gray-300 p-5 z-30 rounded-lg shadow-lg relative">
                            <h3 className="text-lg font-bold text-white">{exp.title}</h3>
                            <h4 className="text-gray-400 text-sm mb-2">{exp.date}</h4>
                            <p className="text-gray-300">{exp.description}</p>
                            <div className="absolute -left-[18px] top-[1.4rem] -translate-y-2/3
                                border-r-gray-300 border-r-[17px] border-t-transparent border-t-[8px]
                                border-b-transparent border-b-[8px]">
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Experience;
