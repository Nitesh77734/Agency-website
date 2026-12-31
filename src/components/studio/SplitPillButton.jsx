import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Signature Split Pill CTA Button:
 * Deep Forest Green pill label paired with a circular Amber Gold arrow icon button.
 * On hover, the arrow rotates 45deg with smooth magnetic spring pull.
 */
export function SplitPillButton({
  children,
  to,
  href,
  onClick,
  external = false,
  variant = 'green', // 'green' | 'amber' | 'outline' | 'dark-on-amber'
  type = 'button',
  className = '',
  fullWidth = false,
}) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleMouseMove = (event) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * 0.12;
    const y = (event.clientY - (rect.top + rect.height / 2)) * 0.16;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  const styles = {
    green: {
      pill: 'bg-[#2A4B33] text-[#FFFFFF] group-hover:bg-[#1F3826]',
      circle: 'bg-[#F5A623] text-[#1A1A1A] group-hover:bg-[#E59615]',
    },
    amber: {
      pill: 'bg-[#F5A623] text-[#1A1A1A] group-hover:bg-[#E59615]',
      circle: 'bg-[#2A4B33] text-[#FFFFFF] group-hover:bg-[#1F3826]',
    },
    outline: {
      pill: 'bg-[#FFFFFF] text-[#1A1A1A] border border-[#E6E6E1] group-hover:border-[#2A4B33]',
      circle: 'bg-[#2A4B33] text-[#FFFFFF] group-hover:bg-[#F5A623] group-hover:text-[#1A1A1A]',
    },
    'dark-on-amber': {
      pill: 'bg-[#1A1A1A] text-[#FFFFFF] group-hover:bg-[#2A4B33]',
      circle: 'bg-[#FFFFFF] text-[#1A1A1A]',
    },
    'white-on-green': {
      pill: 'bg-[#FFFFFF] text-[#1A1A1A] group-hover:bg-[#F5F5F2]',
      circle: 'bg-[#F5A623] text-[#1A1A1A]',
    },
  };

  const v = styles[variant] || styles.green;
  const wrapperClass = `group inline-flex items-center gap-1.5 cursor-pointer will-change-transform transition-transform duration-300 ease-out ${
    fullWidth ? 'w-full justify-between' : ''
  } ${className}`;

  const inner = (
    <>
      <span
        className={`inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[14px] font-semibold tracking-[-0.01em] transition-colors duration-300 ${
          fullWidth ? 'flex-1' : ''
        } ${v.pill}`}
      >
        {children}
      </span>
      <span
        className={`inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${v.circle}`}
      >
        <ArrowRight className="h-4.5 w-4.5 -rotate-45 transition-transform duration-300 ease-out group-hover:rotate-0" />
      </span>
    </>
  );

  if (to) {
    return (
      <Link
        ref={ref}
        to={to}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={wrapperClass}
      >
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={wrapperClass}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={wrapperClass}
    >
      {inner}
    </button>
  );
}
