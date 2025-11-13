'use client';
import { useState } from 'react';
import Counter from './components/Counter';
import ThemeSwitcher from './components/ThemeSwitcher';
import Login from './components/Login';
import ShoppingInput from './components/ShoppingInput';
import ShoppingList from './components/ShoppingList';

export default function Home() {
  // loginStatus: false means not logged in. If logged in, store the username.
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [theme, setTheme] = useState('bg-white');

  // initial sample data (optional)
  const [items, setItems] = useState([
    { id: '1', name: 'Milk', category: 'Dairy', purchased: false },
    { id: '2', name: 'Bread', category: 'Bakery', purchased: true },
  ]);

  // Add item (prepend to maintain newest-first order; you can push instead)
  const handleAdd = (newItem) => {
    // maintain list order: add to top
    setItems((prev) => [newItem, ...prev]);
  };

  // Toggle purchased state (do not mutate state directly)
  const handleTogglePurchased = (id) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, purchased: !it.purchased } : it))
    );
  };

  // Delete item by id
  const handleDelete = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const handleLogin = (username) => {
    // called by Login component on successful auth
    setLoggedInUser(username);
  };

  const handleLogout = () => {
    setLoggedInUser(null);
  };

  return (
    <main className={`min-h-screen ${theme} transition-colors duration-300`}>
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-center mb-8">Lab 7 – Interactive Components (Next.js)</h1>

        {/* Conditional rendering based on login state */}
        {!loggedInUser ? (
          // show login form
          <div className="flex justify-center">
            <Login onLogin={handleLogin} />
          </div>
        ) : (
          // show components
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className={`p-6 rounded-xl shadow ${theme.includes('bg-gray-900') ? 'bg-gray-800 text-white' : 'bg-white'}`}>
                <h2 className="text-xl font-semibold mb-4">Counter</h2>
                <Counter />
              </div>

              <div className={`p-6 rounded-xl shadow ${theme.includes('bg-gray-900') ? 'bg-gray-800 text-white' : 'bg-white'}`}>
                <h2 className="text-xl font-semibold mb-4">Theme Switcher</h2>
                <ThemeSwitcher onThemeChange={setTheme} />
              </div>
            </div>

            {/* Shopping List App */}
            <div className={`p-6 rounded-lg ${theme.includes('bg-gray-900') ? 'bg-gray-800 text-white' : 'bg-gray-100'}`}>
              <h2 className="text-2xl font-bold text-center mb-4">Shopping List App</h2>
              <p className={`text-center mb-6 ${theme.includes('bg-gray-900') ? 'text-gray-300' : 'text-gray-600'}`}>Add items, mark purchased, delete — using React state</p>

              {/* Input */}
              <ShoppingInput onAdd={handleAdd} />

              {/* List container with ordering controls and summary */}
              <div className={`p-4 rounded-lg shadow-md mt-6 ${theme.includes('bg-gray-900') ? 'bg-gray-700 text-white' : 'bg-white'}`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold">Your Items</h3>
                  <div className={`text-sm ${theme.includes('bg-gray-900') ? 'text-gray-300' : 'text-gray-600'}`}>
                    Total: <span className="font-medium">{items.length}</span>
                    {' • '}
                    Purchased: <span className="font-medium">{items.filter(i => i.purchased).length}</span>
                  </div>
                </div>

                <ShoppingList
                  items={items}
                  onTogglePurchased={handleTogglePurchased}
                  onDelete={handleDelete}
                />
              </div>
            </div>
          </div>
        )}

        {loggedInUser && (
          <div className="text-center mt-8">
            <button
              onClick={handleLogout}
              className="px-6 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
