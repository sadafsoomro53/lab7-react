'use client';
import { useState } from 'react';

export default function ShoppingInput({ onAdd }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      const newItem = {
        id: Date.now().toString(),
        name: name.trim(),
        category: category.trim() || 'General',
        purchased: false,
      };
      onAdd(newItem);
      setName('');
      setCategory('');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-black dark:text-white">Add New Item</h2>
      <form onSubmit={handleSubmit} className="flex gap-4">
        <input
          type="text"
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 px-3 py-2 border border-gray-300
           dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2
           focus:ring-blue-500 bg-white dark:bg-gray-600 text-black
            dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
          required
        />
        <input
          type="text"
          placeholder="Category (optional)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2
           focus:ring-blue-500 bg-white dark:bg-gray-600 text-black dark:text-white placeholder-gray-500
            dark:placeholder-gray-400"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Add
        </button>
      </form>
    </div>
  );
}
