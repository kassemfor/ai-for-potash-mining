
import React from 'react';
import { CATEGORIES } from '../constants';
import { type ChatCategory } from '../types';

interface CategorySelectorProps {
  selectedCategory: ChatCategory;
  onSelectCategory: (category: ChatCategory) => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="bg-gray-800/50 rounded-lg p-4 mb-4 backdrop-blur-sm">
      <h2 className="text-sm font-semibold text-gray-300 mb-3 text-center">Select a Topic</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {Object.values(CATEGORIES).map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`flex flex-col items-center justify-center p-3 text-center rounded-lg transition-all duration-300 transform hover:-translate-y-1
                ${isSelected ? 'bg-cyan-600/80 shadow-lg ring-2 ring-cyan-400' : 'bg-gray-700/60 hover:bg-gray-600/80'}`}
            >
              <category.icon className={`w-7 h-7 mb-2 ${isSelected ? 'text-white' : 'text-cyan-300'}`} />
              <span className={`text-xs font-medium ${isSelected ? 'text-white' : 'text-gray-200'}`}>{category.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategorySelector;
