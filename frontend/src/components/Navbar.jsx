// components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ isAuthenticated, userRole, onLogout, toggleSidebar }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-gradient-to-r from-emerald-800 to-green-800 text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <button 
              onClick={toggleSidebar}
              className="mr-4 p-2 rounded-md text-emerald-200 hover:bg-emerald-700 md:hidden"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
            
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-emerald-500 p-2 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              <span className="text-xl font-bold">GreenNotes</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-emerald-100 hover:text-white font-medium transition-colors">Home</Link>
            
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="text-emerald-100 hover:text-white font-medium transition-colors">Login</Link>
                <Link to="/register" className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">Register</Link>
              </>
            ) : (
              <>
                <Link to={userRole === 'admin' ? '/admin' : '/dashboard'} className="text-emerald-100 hover:text-white font-medium transition-colors">
                  {userRole === 'admin' ? 'Admin Dashboard' : 'My Dashboard'}
                </Link>
                <Link to="/notes" className="text-emerald-100 hover:text-white font-medium transition-colors">My Notes</Link>
                <button 
                  onClick={onLogout}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Logout
                </button>
              </>
            )}
          </div>
          
          {isAuthenticated && (
            <div className="md:hidden flex items-center">
              <div className="bg-emerald-500 h-8 w-8 rounded-full flex items-center justify-center font-bold">
                {userRole === 'admin' ? 'A' : 'U'}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;