'use client';
import { useState } from 'react';

export default function ThemeSwitcher({ onThemeChange }) {
  const [selected, setSelected] = useState('white');

  const themes = [
    { id: 'white', name: 'Light', class: 'bg-white' },
    { id: 'blue', name: 'Blue', class: 'bg-blue-50' },
    { id: 'green', name: 'Green', class: 'bg-green-50' },
    { id: 'dark', name: 'Dark', class: 'bg-gray-900 text-white' },
  ];

  const handleTheme = (theme) => {
    setSelected(theme.id);
    onThemeChange(theme.class);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-black dark:text-white">Select Theme:</p>
      <div className="flex gap-2 flex-wrap justify-center">
        {themes.map((theme) => (
          <button
            key={theme.id}
            onClick={() => handleTheme(theme)}
            className={`px-3 py-2 rounded border hover:scale-105 transition text-black dark:text-white ${
              selected === theme.id ? 'border-blue-600' : 'border-gray-300 dark:border-gray-600'
            }`}
          >
            {theme.name}
          </button>
        ))}
      </div>
    </div>
  );
}
