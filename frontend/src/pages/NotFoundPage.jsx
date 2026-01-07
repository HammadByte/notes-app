// pages/NotFoundPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="max-w-4xl mx-auto text-center py-16 md:py-24">
      <div className="mb-8 inline-block p-4 bg-emerald-100 rounded-full">
        <div className="bg-emerald-500 p-4 rounded-full">
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
      </div>
      
      <h1 className="text-6xl md:text-8xl font-bold text-emerald-900 mb-6">404</h1>
      <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-6">Page Not Found</h2>
      
      <p className="text-xl text-emerald-700 max-w-2xl mx-auto mb-10">
        Oops! The page you're looking for seems to have wandered off into the digital forest. 
        Let's help you find your way back to greener pastures.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link 
          to="/" 
          className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all shadow-lg hover:shadow-xl"
        >
          Go Back Home
        </Link>
        <Link 
          to="/dashboard" 
          className="bg-white border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50 font-bold py-3 px-8 rounded-lg text-lg transition-all"
        >
          My Dashboard
        </Link>
      </div>
      
      <div className="mt-16 bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-8 border border-emerald-200">
        <h3 className="text-2xl font-bold text-emerald-900 mb-4">While you're here...</h3>
        <p className="text-emerald-700 mb-6">
          Explore these popular sections of GreenNotes:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link 
            to="/notes" 
            className="bg-white hover:bg-emerald-50 border border-emerald-200 rounded-xl p-4 transition-all"
          >
            <div className="text-emerald-600 mb-2">
              <svg className="w-6 h-6 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              My Notes
            </div>
            <p className="text-sm text-emerald-600">Manage all your notes in one place</p>
          </Link>
          
          <Link 
            to="/dashboard" 
            className="bg-white hover:bg-emerald-50 border border-emerald-200 rounded-xl p-4 transition-all"
          >
            <div className="text-emerald-600 mb-2">
              <svg className="w-6 h-6 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
              </svg>
              Dashboard
            </div>
            <p className="text-sm text-emerald-600">View your stats and quick actions</p>
          </Link>
          
          <Link 
            to="/register" 
            className="bg-white hover:bg-emerald-50 border border-emerald-200 rounded-xl p-4 transition-all"
          >
            <div className="text-emerald-600 mb-2">
              <svg className="w-6 h-6 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
              </svg>
              Get Started
            </div>
            <p className="text-sm text-emerald-600">Create your free account</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;