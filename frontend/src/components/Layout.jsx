// components/Layout.jsx
import React, { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  
  // Mock authentication state (would come from context/state management)
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState('user'); // 'user' or 'admin'
  
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole('user');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50">
      <Navbar 
        isAuthenticated={isAuthenticated} 
        userRole={userRole}
        onLogout={handleLogout}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />
      
      <Sidebar 
        isOpen={sidebarOpen} 
        closeSidebar={() => setSidebarOpen(false)}
        isAuthenticated={isAuthenticated}
        userRole={userRole}
      />
      
      <main className="pt-16 pb-10 px-4 md:px-6 lg:px-8">
        <Outlet context={{ setIsAuthenticated, setUserRole }} />
      </main>
      
      <footer className="bg-gradient-to-r from-emerald-900 to-green-900 text-white py-6 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h2 className="text-xl font-bold flex items-center">
              <span className="bg-emerald-500 p-2 rounded-lg mr-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </span>
              GreenNotes
            </h2>
            <p className="text-emerald-200 mt-2">Your eco-friendly notes application</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-emerald-200">© {new Date().getFullYear()} GreenNotes. All rights reserved.</p>
            <p className="text-emerald-300 text-sm mt-1">Organize your thoughts sustainably</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;