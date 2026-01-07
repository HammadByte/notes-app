// pages/AdminDashboard.jsx
import React from 'react';

const AdminDashboard = () => {
  // Mock admin data
  const adminStats = {
    totalUsers: 1247,
    totalNotes: 8923,
    totalAdmins: 5,
    activeUsers: 843
  };
  
  const latestNotes = [
    { id: 1, title: 'Quarterly Report', user: 'John Smith', time: '10 min ago', category: 'Business' },
    { id: 2, title: 'Recipe Ideas', user: 'Emma Wilson', time: '25 min ago', category: 'Personal' },
    { id: 3, title: 'Project Timeline', user: 'Michael Brown', time: '1 hour ago', category: 'Work' },
    { id: 4, title: 'Book Recommendations', user: 'Sarah Johnson', time: '2 hours ago', category: 'Education' },
    { id: 5, title: 'Meeting Summary', user: 'David Lee', time: '3 hours ago', category: 'Work' },
    { id: 6, title: 'Travel Itinerary', user: 'Lisa Chen', time: '5 hours ago', category: 'Travel' },
  ];
  
  const recentUsers = [
    { id: 1, name: 'Alex Turner', email: 'alex@example.com', joinDate: 'Today', notes: 12 },
    { id: 2, name: 'Maria Garcia', email: 'maria@example.com', joinDate: 'Yesterday', notes: 5 },
    { id: 3, name: 'James Wilson', email: 'james@example.com', joinDate: '2 days ago', notes: 8 },
    { id: 4, name: 'Sophie Miller', email: 'sophie@example.com', joinDate: '3 days ago', notes: 3 },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Admin Header */}
      <div className="mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-2">
              Admin Dashboard
            </h1>
            <p className="text-emerald-700 text-lg">
              Overview of your GreenNotes platform
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <span className="inline-flex items-center bg-emerald-100 text-emerald-800 font-bold px-4 py-2 rounded-full">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span>
              System Status: <span className="ml-1 text-emerald-600">All Systems Operational</span>
            </span>
          </div>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 font-medium">Total Users</p>
              <h3 className="text-3xl font-bold mt-2">{adminStats.totalUsers.toLocaleString()}</h3>
            </div>
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0c0 1.657-4.03 3-9 3s-9-1.343-9-3"></path>
              </svg>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-emerald-400 border-opacity-50">
            <p className="text-sm text-emerald-100">
              <span className="font-bold">{adminStats.activeUsers}</span> active users
            </p>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-emerald-600 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 font-medium">Total Notes</p>
              <h3 className="text-3xl font-bold mt-2">{adminStats.totalNotes.toLocaleString()}</h3>
            </div>
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-emerald-400 border-opacity-50">
            <p className="text-sm text-emerald-100">
              Average: <span className="font-bold">{Math.round(adminStats.totalNotes / adminStats.totalUsers)}</span> notes per user
            </p>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-emerald-700 to-green-700 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 font-medium">Total Admins</p>
              <h3 className="text-3xl font-bold mt-2">{adminStats.totalAdmins}</h3>
            </div>
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A7.968 7.968 0 015 16c0-2.786.992-5.343 2.635-7.346M12 15v2m0 0v2m0-2h2m-2 0H8m6 4a8 8 0 100-16 8 8 0 000 16z"></path>
              </svg>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-emerald-400 border-opacity-50">
            <p className="text-sm text-emerald-100">
              You are an <span className="font-bold">Administrator</span>
            </p>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-emerald-800 to-green-800 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 font-medium">Storage Used</p>
              <h3 className="text-3xl font-bold mt-2">2.4 GB</h3>
            </div>
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
              </svg>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-emerald-400 border-opacity-50">
            <p className="text-sm text-emerald-100">
              <span className="font-bold">24%</span> of 10 GB capacity
            </p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Latest Notes */}
        <div className="bg-white rounded-xl shadow-lg border border-emerald-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-emerald-900">Latest Notes</h2>
            <button className="text-emerald-600 hover:text-emerald-800 font-medium text-sm">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {latestNotes.map(note => (
              <div key={note.id} className="flex items-center justify-between p-4 hover:bg-emerald-50 rounded-lg transition-colors">
                <div className="flex items-center">
                  <div className="bg-emerald-100 p-2 rounded-lg mr-4">
                    <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-emerald-900">{note.title}</h4>
                    <p className="text-sm text-emerald-600">
                      By {note.user} • {note.time} • <span className="text-emerald-500">{note.category}</span>
                    </p>
                  </div>
                </div>
                <button className="text-emerald-600 hover:text-emerald-800 p-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
        
        {/* Recent Users */}
        <div className="bg-white rounded-xl shadow-lg border border-emerald-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-emerald-900">Recent Users</h2>
            <button className="text-emerald-600 hover:text-emerald-800 font-medium text-sm">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {recentUsers.map(user => (
              <div key={user.id} className="flex items-center justify-between p-4 hover:bg-emerald-50 rounded-lg transition-colors">
                <div className="flex items-center">
                  <div className="bg-gradient-to-r from-emerald-400 to-green-400 text-white h-10 w-10 rounded-full flex items-center justify-center font-bold mr-4">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-medium text-emerald-900">{user.name}</h4>
                    <p className="text-sm text-emerald-600">{user.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-emerald-600">Joined {user.joinDate}</p>
                  <p className="text-sm font-medium text-emerald-700">{user.notes} notes</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Admin Actions */}
      <div className="bg-white rounded-xl shadow-lg border border-emerald-100 p-6">
        <h2 className="text-2xl font-bold text-emerald-900 mb-6">Admin Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <button className="flex items-center justify-center p-4 border-2 border-emerald-200 hover:border-emerald-400 text-emerald-700 rounded-xl transition-all hover:bg-emerald-50">
            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0c0 1.657-4.03 3-9 3s-9-1.343-9-3"></path>
            </svg>
            Manage Users
          </button>
          
          <button className="flex items-center justify-center p-4 border-2 border-emerald-200 hover:border-emerald-400 text-emerald-700 rounded-xl transition-all hover:bg-emerald-50">
            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            View All Notes
          </button>
          
          <button className="flex items-center justify-center p-4 border-2 border-emerald-200 hover:border-emerald-400 text-emerald-700 rounded-xl transition-all hover:bg-emerald-50">
            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
            </svg>
            View Analytics
          </button>
          
          <button className="flex items-center justify-center p-4 border-2 border-emerald-200 hover:border-emerald-400 text-emerald-700 rounded-xl transition-all hover:bg-emerald-50">
            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
            </svg>
            Security Settings
          </button>
          
          <button className="flex items-center justify-center p-4 border-2 border-emerald-200 hover:border-emerald-400 text-emerald-700 rounded-xl transition-all hover:bg-emerald-50">
            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path>
            </svg>
            Backup Data
          </button>
          
          <button className="flex items-center justify-center p-4 border-2 border-emerald-200 hover:border-emerald-400 text-emerald-700 rounded-xl transition-all hover:bg-emerald-50">
            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            System Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;