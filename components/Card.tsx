import React from 'react';

interface CardProps {
  title: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ title, className, children, onClick }) => {
  const cardClasses = `
    bg-cod-gray-900/50 backdrop-blur-sm border border-gold-600/10 rounded-xl shadow-2xl p-6 relative overflow-hidden
    ${className}
    ${onClick ? 'cursor-pointer transition-all duration-300 hover:border-gold-600/30 hover:bg-cod-gray-900/80' : ''}
  `;

  return (
    <div className={cardClasses} onClick={onClick}>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-50"></div>
      <h3 className="text-lg font-bold text-gold-400 mb-4 tracking-wide">{title}</h3>
      <div>{children}</div>
    </div>
  );
};

export default Card;
