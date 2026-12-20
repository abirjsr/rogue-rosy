import React from 'react';

interface OffsetButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
  faceClassName?: string;
  ariaLabel?: string;
}

export function OffsetButton({
  children,
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  faceClassName = '',
  ariaLabel,
}: OffsetButtonProps) {
  const inner = (
    <>
      <span
        aria-hidden="true"
        className="absolute top-[16%] left-[5%] w-[99.5%] h-full rounded-[20px] bg-[#f2ff00] border-2 border-[#ecff00] transition-transform duration-150"
      />
      <span
        className={`relative z-10 flex items-center justify-center rounded-[20px] bg-[#e01a1a] border-2 border-[#ecff00] px-[52px] py-[14px] font-cool text-[17px] font-bold uppercase tracking-[1px] text-[#ecff00] whitespace-nowrap transition-transform duration-150 ease-out group-hover:translate-x-[3px] group-hover:translate-y-[3px] group-active:translate-x-[6px] group-active:translate-y-[6px] ${
          disabled ? 'opacity-60 group-hover:translate-x-0 group-hover:translate-y-0' : ''
        } ${faceClassName}`}
      >
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={
          onClick
            ? (e) => {
                e.preventDefault();
                onClick();
              }
            : undefined
        }
        aria-label={ariaLabel}
        className={`group relative inline-block no-underline ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`group relative inline-block bg-transparent border-0 p-0 ${
        disabled ? 'cursor-not-allowed' : ''
      } ${className}`}
    >
      {inner}
    </button>
  );
}
