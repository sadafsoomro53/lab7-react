'use client';
import { useState } from 'react';

export default function ShoppingItem({ item, onTogglePurchased, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(item.name);
  const [editCategory, setEditCategory] = useState(item.category);

  const handleSave = () => {
    // For simplicity, we'll assume editing is handled by parent, but here we just toggle edit mode
    setIsEditing(false);
  };

  return (
    <div className={`flex items-center justify-between p-3 border rounded-lg ${item.purchased ? 'bg-green-50 dark:bg-green-900 border-green-200 dark:border-green-700'
     : 'bg-white dark:bg-gray-600 border-gray-200 dark:border-gray-500'}`}>
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={item.purchased}
          onChange={() => onTogglePurchased(item.id)}
          className="w-4 h-4"
        />
        {isEditing ? (
          <div className="flex gap-2">
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="px-2 py-1 border rounded bg-white dark:bg-gray-500 text-black dark:text-white border-gray-300 dark:border-gray-400"
            />
            <input
              type="text"
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
              className="px-2 py-1 border rounded bg-white dark:bg-gray-500 text-black dark:text-white border-gray-300 dark:border-gray-400"
            />
          </div>
        ) : (
          <div>
            <span className={`font-medium text-black dark:text-white ${item.purchased ? 'line-through text-gray-500 dark:text-gray-400' : ''}`}>
              {item.name}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">({item.category})</span>
          </div>
        )}
      </div>
      <div className="flex gap-2">
        {isEditing ? (
          <button onClick={handleSave} className="px-2 py-1 bg-green-500 text-white rounded text-sm">
            Save
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)} className="px-2 py-1 bg-yellow-500 text-white rounded text-sm">
            Edit
          </button>
        )}
        <button onClick={() => onDelete(item.id)} className="px-2 py-1 bg-red-500 text-white rounded text-sm">
          Delete
        </button>
      </div>
    </div>
  );
}
