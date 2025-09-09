import React from 'react';
import { Link } from 'react-router-dom';
import LogoutButton from './LogoutButton'; 

function Header() {
  return (
    <div>

      <nav className="bg-gray-900 text-white shadow-md fixed top-0 w-full z-10 p-[10px] shadow-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center flex-wrap gap-[30px]">
        <a className="text-2xl font-bold" href="#">
          IB Brand
        </a>

        <div className='flex gap-[30px]'>

        
        {/* Nav Bar */}
        <div className="flex space-x-6 mt-[10px] bg-blue-700 rounded p-[8px] pl-[20px] pr-[20px] transform transition-transform duration-200 hover:scale-125">
          <Link to={'/dashboard'} className="hover:text-gray-300">
            Dashboard
          </Link>
        </div>

        <div className="flex space-x-6 mt-[10px] bg-blue-700 rounded p-[8px] pl-[20px] pr-[20px] transform transition-transform duration-200 hover:scale-125">
          <Link 
            to={'/addtocard'} 
          >
            🛒
            cart
          </Link>

        </div>


        </div>



      </div>
        <LogoutButton />
    </nav>
      
    </div>
  );
}

export default Header;
