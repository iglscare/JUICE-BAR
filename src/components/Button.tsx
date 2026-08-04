import React from 'react';

export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'tertiary';
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
}

export const ButtonComponent: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  target,
  rel,
  type = 'button',
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium text-sm md:text-base rounded-full px-7 py-3 transition-all duration-300 transform active:scale-95 cursor-pointer whitespace-nowrap select-none';

  const variantStyles = {
    primary: 'bg-black text-white hover:bg-zinc-800 shadow-primary-btn',
    secondary: 'bg-white text-black hover:bg-slate-50 shadow-secondary-btn',
    tertiary: 'bg-white text-black hover:bg-slate-50 shadow-tertiary-btn',
  };

  const combinedClasses = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={combinedClasses}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClasses}>
      {children}
    </button>
  );
};

export const Button = React.memo(ButtonComponent);
export default Button;
