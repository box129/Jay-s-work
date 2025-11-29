import React from 'react';

interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  href?: string;
}

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
}) => {
  const baseStyles = 'font-montserrat font-semibold rounded-full flex items-center justify-center gap-2.5 transition-all duration-300';

  const variantStyles = {
    primary: 'bg-black text-white hover:bg-gray-800 hover:scale-105',
    secondary: 'bg-white text-black hover:bg-gray-100 hover:scale-105',
    outline: 'border border-black text-black hover:bg-black hover:text-white',
  };

  const sizeStyles = {
    sm: 'px-6 py-2 text-sm',
    md: 'px-8 py-3 text-base',
    lg: 'px-10 py-4 text-lg',
  };

  const buttonClass = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={buttonClass}>
        {label}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={buttonClass}>
      {label}
    </button>
  );
};

export default Button;
