"use client";

import { useState } from "react";

export default function ColorSelector({
  colors,
  onSelect,
}: {
  colors: string[];
  onSelect: (color: string) => void;
}) {
  const [selected, setSelected] = useState(colors[0] || "");

  if (!colors || colors.length === 0) return null;

  const handleSelect = (color: string) => {
    setSelected(color);
    onSelect(color);
  };

  return (
    <div className="mb-6">
      <h3 className="text-offwhite font-display tracking-widest mb-3 text-sm">SELECT COLOR</h3>
      <div className="flex gap-3 flex-wrap">
        {colors.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => handleSelect(color)}
            className={`px-4 py-2 border text-xs font-bold uppercase tracking-wider rounded transition ${
              selected === color
                ? "border-red-glow bg-red-glow/10 text-red-glow"
                : "border-gray-700 text-gray-400 hover:border-gray-500"
            }`}
          >
            {color}
          </button>
        ))}
      </div>
    </div>
  );
}