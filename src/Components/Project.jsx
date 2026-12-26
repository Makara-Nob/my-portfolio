import React from 'react';
import ShoppingCartImg from '../assets/E-commerce.png';
import MobilePhoneShopImg from '../assets/Mobile-Phone-Shop.png';

const projects = [
  {
    title: 'Shopping Cart',
    summary: `Features REST APIs, JWT authentication, role-based access, CRUD operations, 
        image uploads, and Dockerized deployment with a database for 
        efficient data management.`,
    image: ShoppingCartImg,
    languages: ['Spring', 'PostgreSQL', 'Docker']
  },
  {
    title: 'Mobile Phone Shop',
    summary: `Features REST APIs, JWT authentication, role & permission-based access, CRUD operations, pagination, reporting, file uploads, and unit tests, with PostgreSQL for efficient data management.`,
    image: MobilePhoneShopImg,
    languages: ['Spring', 'PostgreSQL']
  },
];

function Project() {
  return (
    <div className="grid grid-cols-1 w-full justify-center gap-8 p-6">
      {projects.map((project) => (
        <div className="bg-slate-950 flex flex-col h-auto p-6 rounded-lg shadow-lg mx-auto transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-slate-900 duration-300" key={project.title}>
          <div className="flex-grow mb-4 flex-col items-center justify-center grid md:grid-cols-2 gap-3">
            <div className='grid grid-cols-1 text-left'>
                <h1 className="text-2xl font-bold mb-2">{project.title}</h1>
                <p className="text-gray-300 text-base md:text-left">{project.summary}</p>
            </div>
            <img 
                src={project.image} 
                alt={project.title} 
                className="hidden max-w-xs md:block w-full h-auto rounded-lg mb-4 object-cover" 
              />
          </div>
          <div className="flex gap-2 flex-wrap justify-center">
            {project.languages.map((language, id) => (
              <span className="bg-gray-800 text-gray-300 px-4 py-2 rounded-lg text-sm font-medium" key={id}>
                {language}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Project;
