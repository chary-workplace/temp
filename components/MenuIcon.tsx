import React from 'react';

interface MenuIconProps {
  isOpen: boolean;
}

const MenuIcon: React.FC<MenuIconProps> = ({ isOpen }) => {
  // Brand colors distributed across the 9 dots
  const dotColors = [
    'bg-[#EA4335]', // Red
    'bg-[#FBBC04]', // Yellow
    'bg-[#34A853]', // Green
    'bg-[#4285F4]', // Blue
    'bg-[#EA4335]', // Red
    'bg-[#FBBC04]', // Yellow
    'bg-[#34A853]', // Green
    'bg-[#4285F4]', // Blue
    'bg-[#EA4335]', // Red
  ];

  return (
    <div className={`grid grid-cols-3 gap-[4px] p-1 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${isOpen ? 'rotate-90' : ''}`}>
      {dotColors.map((color, i) => (
        <div
          key={i}
          className={`w-[4px] h-[4px] rounded-full transition-all duration-500 ${color} ${
            isOpen ? 'scale-90 opacity-80' : 'scale-100 opacity-100'
          }`}
        />
      ))}
    </div>
  );
};

export default MenuIcon;