// pages/UserDashboard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const UserDashboard = () => {
  // Mock data
  const userStats = {
    totalNotes: 24,
    recentNotes: 5,
    categories: 6,
    lastUpdated: '2 hours ago'
  };
  
  const recentNotes = [
    { id: 1, title: 'Meeting Notes', category: 'Work', date: 'Today', excerpt: 'Discussed new project requirements with the team...' },
    { id: 2, title: 'Shopping List', category: 'Personal', date: 'Yesterday', excerpt: 'Milk, Eggs, Bread, Coffee, Fruits...' },
    { id: 3, title: 'Project Ideas', category: 'Ideas', date: '2 days ago', excerpt: 'New app concept for sustainable living...' },
    { id: 4, title: 'Learning Goals', category: 'Education', date: '3 days ago', excerpt: 'Complete React course by end of month...' },
    { id: 5, title: 'Travel Plans', category: 'Travel', date: '1 week ago', excerpt: 'Research destinations for summer vacation...' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-2">
          Welcome back, <span className="text-emerald-600">Alex</span>!
        </h1>
        <p className="text-emerald-700 text-lg">
          Here's what's happening with your notes today.
        </p>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-emerald-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-600 font-medium">Total Notes</p>
              <h3 className="text-3xl font-bold text-emerald-900 mt-2">{userStats.totalNotes}</h3>
            </div>
            <div className="bg-emerald-100 p-3 rounded-lg">
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-lg border border-emerald-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-600 font-medium">Recent Notes</p>
              <h3 className="text-3xl font-bold text-emerald-900 mt-2">{userStats.recentNotes}</h3>
            </div>
            <div className="bg-emerald-100 p-3 rounded-lg">
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-lg border border-emerald-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-600 font-medium">Categories</p>
              <h3 className="text-3xl font-bold text-emerald-900 mt-2">{userStats.categories}</h3>
            </div>
            <div className="bg-emerald-100 p-3 rounded-lg">
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
              </svg>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-lg border border-emerald-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-600 font-medium">Last Updated</p>
              <h3 className="text-3xl font-bold text-emerald-900 mt-2">{userStats.lastUpdated}</h3>
            </div>
            <div className="bg-emerald-100 p-3 rounded-lg">
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      {/* Quick Actions */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-emerald-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link 
            to="/notes?action=create" 
            className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white rounded-xl p-6 flex flex-col items-center justify-center shadow-lg hover:shadow-xl transition-all"
          >
            <div className="bg-white bg-opacity-20 p-3 rounded-full mb-4">
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <span className="text-xl font-bold">Create Note</span>
          </Link>
          
          <Link 
            to="/notes" 
            className="bg-white border-2 border-emerald-300 hover:border-emerald-500 text-emerald-700 rounded-xl p-6 flex flex-col items-center justify-center shadow-lg hover:shadow-xl transition-all"
          >
            <div className="bg-emerald-100 p-3 rounded-full mb-4">
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
              </svg>
            </div>
            <span className="text-xl font-bold">View All Notes</span>
          </Link>
          
          <div className="bg-white border-2 border-emerald-300 hover:border-emerald-500 text-emerald-700 rounded-xl p-6 flex flex-col items-center justify-center shadow-lg hover:shadow-xl transition-all">
            <div className="bg-emerald-100 p-3 rounded-full mb-4">
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"></path>
              </svg>
            </div>
            <span className="text-xl font-bold">Organize</span>
          </div>
          
          <div className="bg-white border-2 border-emerald-300 hover:border-emerald-500 text-emerald-700 rounded-xl p-6 flex flex-col items-center justify-center shadow-lg hover:shadow-xl transition-all">
            <div className="bg-emerald-100 p-3 rounded-full mb-4">
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </div>
            <span className="text-xl font-bold">Settings</span>
          </div>
        </div>
      </div>
      
      {/* Recent Notes */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-emerald-900">Recent Notes</h2>
          <Link 
            to="/notes" 
            className="text-emerald-600 hover:text-emerald-800 font-medium flex items-center"
          >
            View all
            <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </Link>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg border border-emerald-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-emerald-50">
                <tr>
                  <th className="text-left py-4 px-6 text-emerald-800 font-semibold">Title</th>
                  <th className="text-left py-4 px-6 text-emerald-800 font-semibold">Category</th>
                  <th className="text-left py-4 px-6 text-emerald-800 font-semibold">Date</th>
                  <th className="text-left py-4 px-6 text-emerald-800 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-100">
                {recentNotes.map(note => (
                  <tr key={note.id} className="hover:bg-emerald-50 transition-colors">
                    <td className="py-4 px-6">
                      <div>
                        <h4 className="font-medium text-emerald-900">{note.title}</h4>
                        <p className="text-sm text-emerald-600 mt-1 truncate max-w-xs">{note.excerpt}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-block bg-emerald-100 text-emerald-800 text-sm font-medium px-3 py-1 rounded-full">
                        {note.category}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-emerald-700">{note.date}</td>
                    <td className="py-4 px-6">
                      <div className="flex space-x-2">
                        <button className="text-emerald-600 hover:text-emerald-800 p-1">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                          </svg>
                        </button>
                        <button className="text-emerald-600 hover:text-emerald-800 p-1">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                          </svg>
                        </button>
                        <button className="text-red-500 hover:text-red-700 p-1">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;