'use client';
import { useState } from 'react';
import ShoppingItem from './ShoppingItem';

export default function ShoppingList({ items, onTogglePurchased, onDelete }) {
  const [sortBy, setSortBy] = useState('name'); // 'name', 'category', 'purchased'

  const sortedItems = [...items].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    } else if (sortBy === 'category') {
      return a.category.localeCompare(b.category);
    } else if (sortBy === 'purchased') {
      return a.purchased === b.purchased ? 0 : a.purchased ? 1 : -1;
    }
    return 0;
  });

  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <label className="text-sm font-medium text-black dark:text-white">Sort by:</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-600 text-black dark:text-white"
        >
          <option value="name">Name</option>
          <option value="category">Category</option>
          <option value="purchased">Purchased</option>
        </select>
      </div>
      <div className="space-y-2">
        {sortedItems.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-4">No items in your list.</p>
        ) : (
          sortedItems.map((item) => (
            <ShoppingItem
              key={item.id}
              item={item}
              onTogglePurchased={onTogglePurchased}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}
