import React from 'react';

export default function Footer({ darkMode }) {
  return (
    <footer className={`py-8 text-center border-t ${darkMode ? 'border-zinc-800 text-zinc-500' : 'border-zinc-200 text-zinc-600'}`}>
      <div className="text-sm">
        © 2026 Siyang Yu • Built with React
      </div>
    </footer>
  );
}