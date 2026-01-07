// pages/NotesManager.jsx
import React, { useState } from 'react';

const NotesManager = () => {
  const [notes, setNotes] = useState([
    { id: 1, title: 'Meeting Notes', category: 'Work', content: 'Discussed new project requirements with the team. Need to finalize timeline by Friday.', lastUpdated: '2023-10-15', isFavorite: true },
    { id: 2, title: 'Shopping List', category: 'Personal', content: 'Milk, Eggs, Bread, Coffee, Fruits, Vegetables, Chicken', lastUpdated: '2023-10-14', isFavorite: false },
    { id: 3, title: 'Project Ideas', category: 'Ideas', content: 'New app concept for sustainable living. Features: carbon footprint tracker, eco-friendly product suggestions, community challenges.', lastUpdated: '2023-10-12', isFavorite: true },
    { id: 4, title: 'Learning Goals', category: 'Education', content: 'Complete React course by end of month. Practice Tailwind CSS. Learn about React 19 features.', lastUpdated: '2023-10-10', isFavorite: false },
    { id: 5, title: 'Travel Plans', category: 'Travel', content: 'Research destinations for summer vacation. Options: Bali, Costa Rica, Greece. Need to compare costs and activities.', lastUpdated: '2023-10-08', isFavorite: true },
    { id: 6, title: 'Book Recommendations', category: 'Reading', content: '1. Atomic Habits by James Clear\n2. Deep Work by Cal Newport\n3. The Psychology of Money by Morgan Housel', lastUpdated: '2023-10-05', isFavorite: false },
  ]);
  
  const [isCreating, setIsCreating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentNote, setCurrentNote] = useState({
    id: null,
    title: '',
    category: '',
    content: '',
    isFavorite: false
  });
  
  const categories = ['Work', 'Personal', 'Ideas', 'Education', 'Travel', 'Reading', 'Health', 'Finance'];

  const handleCreate = () => {
    setCurrentNote({
      id: notes.length + 1,
      title: '',
      category: '',
      content: '',
      isFavorite: false
    });
    setIsCreating(true);
    setIsEditing(false);
  };

  const handleEdit = (note) => {
    setCurrentNote({ ...note });
    setIsEditing(true);
    setIsCreating(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setNotes(notes.filter(note => note.id !== id));
    }
  };

  const handleSave = () => {
    if (isCreating) {
      const newNote = {
        ...currentNote,
        id: notes.length + 1,
        lastUpdated: new Date().toISOString().split('T')[0]
      };
      setNotes([newNote, ...notes]);
    } else if (isEditing) {
      setNotes(notes.map(note => 
        note.id === currentNote.id 
          ? { ...currentNote, lastUpdated: new Date().toISOString().split('T')[0] }
          : note
      ));
    }
    
    setIsCreating(false);
    setIsEditing(false);
    setCurrentNote({
      id: null,
      title: '',
      category: '',
      content: '',
      isFavorite: false
    });
  };

  const handleCancel = () => {
    setIsCreating(false);
    setIsEditing(false);
    setCurrentNote({
      id: null,
      title: '',
      category: '',
      content: '',
      isFavorite: false
    });
  };

  const toggleFavorite = (id) => {
    setNotes(notes.map(note => 
      note.id === id 
        ? { ...note, isFavorite: !note.isFavorite }
        : note
    ));
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-2">
          My Notes
        </h1>
        <p className="text-emerald-700 text-lg">
          Create, read, update, and delete your notes
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Notes List */}
        <div className="lg:col-span-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-emerald-900 mb-4 sm:mb-0">Your Notes ({notes.length})</h2>
            <button 
              onClick={handleCreate}
              className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-bold py-3 px-6 rounded-lg transition-all shadow-lg hover:shadow-xl flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
              </svg>
              Create New Note
            </button>
          </div>
          
          {notes.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg border border-emerald-100 p-12 text-center">
              <div className="inline-block p-4 bg-emerald-100 rounded-full mb-6">
                <svg className="w-12 h-12 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-emerald-900 mb-3">No notes yet</h3>
              <p className="text-emerald-700 mb-6">Create your first note to get started</p>
              <button 
                onClick={handleCreate}
                className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-bold py-3 px-8 rounded-lg transition-all"
              >
                Create Your First Note
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {notes.map(note => (
                <div 
                  key={note.id} 
                  className="bg-white rounded-xl shadow-lg border border-emerald-100 overflow-hidden hover:shadow-xl transition-all"
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="inline-block bg-emerald-100 text-emerald-800 text-sm font-medium px-3 py-1 rounded-full mb-2">
                          {note.category}
                        </span>
                        <h3 className="text-xl font-bold text-emerald-900">{note.title}</h3>
                      </div>
                      <button 
                        onClick={() => toggleFavorite(note.id)}
                        className={`p-2 rounded-full ${note.isFavorite ? 'text-yellow-500' : 'text-emerald-300 hover:text-emerald-500'}`}
                      >
                        {note.isFavorite ? (
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                          </svg>
                        ) : (
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                          </svg>
                        )}
                      </button>
                    </div>
                    
                    <p className="text-emerald-700 mb-6 line-clamp-3">
                      {note.content}
                    </p>
                    
                    <div className="flex justify-between items-center pt-4 border-t border-emerald-100">
                      <span className="text-sm text-emerald-600">Updated: {note.lastUpdated}</span>
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => handleEdit(note)}
                          className="text-emerald-600 hover:text-emerald-800 font-medium py-1 px-3 rounded-lg hover:bg-emerald-50 transition-colors"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(note.id)}
                          className="text-red-500 hover:text-red-700 font-medium py-1 px-3 rounded-lg hover:bg-red-50 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Editor Panel */}
        <div>
          <div className="bg-white rounded-xl shadow-lg border border-emerald-100 p-6 sticky top-24">
            <h2 className="text-2xl font-bold text-emerald-900 mb-6">
              {isCreating ? 'Create New Note' : isEditing ? 'Edit Note' : 'Note Editor'}
            </h2>
            
            {(isCreating || isEditing) ? (
              <div className="space-y-6">
                <div>
                  <label htmlFor="title" className="block text-emerald-800 font-medium mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    id="title"
                    value={currentNote.title}
                    onChange={(e) => setCurrentNote({...currentNote, title: e.target.value})}
                    className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    placeholder="Note title"
                  />
                </div>
                
                <div>
                  <label htmlFor="category" className="block text-emerald-800 font-medium mb-2">
                    Category
                  </label>
                  <select
                    id="category"
                    value={currentNote.category}
                    onChange={(e) => setCurrentNote({...currentNote, category: e.target.value})}
                    className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  >
                    <option value="">Select a category</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label htmlFor="content" className="block text-emerald-800 font-medium mb-2">
                    Content
                  </label>
                  <textarea
                    id="content"
                    value={currentNote.content}
                    onChange={(e) => setCurrentNote({...currentNote, content: e.target.value})}
                    className="w-full h-48 px-4 py-3 border border-emerald-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    placeholder="Write your note here..."
                  />
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="favorite"
                    checked={currentNote.isFavorite}
                    onChange={(e) => setCurrentNote({...currentNote, isFavorite: e.target.checked})}
                    className="h-5 w-5 text-emerald-600 focus:ring-emerald-500 border-emerald-300 rounded"
                  />
                  <label htmlFor="favorite" className="ml-2 text-emerald-700">
                    Mark as favorite
                  </label>
                </div>
                
                <div className="flex space-x-4 pt-4">
                  <button
                    onClick={handleSave}
                    className="flex-1 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-bold py-3 px-4 rounded-lg transition-all"
                  >
                    {isCreating ? 'Create Note' : 'Save Changes'}
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex-1 bg-white border-2 border-emerald-300 text-emerald-700 hover:border-emerald-500 font-bold py-3 px-4 rounded-lg transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="inline-block p-4 bg-emerald-100 rounded-full mb-6">
                  <svg className="w-12 h-12 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-emerald-900 mb-3">Editor is ready</h3>
                <p className="text-emerald-700 mb-6">
                  {notes.length > 0 
                    ? 'Select a note to edit or create a new one'
                    : 'Create your first note to get started'
                  }
                </p>
                <button 
                  onClick={handleCreate}
                  className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-bold py-3 px-8 rounded-lg transition-all w-full"
                >
                  Create New Note
                </button>
              </div>
            )}
            
            {/* Stats */}
            <div className="mt-8 pt-6 border-t border-emerald-100">
              <h4 className="font-bold text-emerald-800 mb-4">Your Notes Stats</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-emerald-700">Total Notes</span>
                  <span className="font-bold text-emerald-900">{notes.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-700">Favorites</span>
                  <span className="font-bold text-emerald-900">{notes.filter(n => n.isFavorite).length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-700">Categories</span>
                  <span className="font-bold text-emerald-900">{new Set(notes.map(n => n.category)).size}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesManager;