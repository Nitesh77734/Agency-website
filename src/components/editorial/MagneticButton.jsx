import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Tactile Magnetic CTA Button — Champagne Gold & Deep Emerald tokens.
 */
export function MagneticButton({
  children,
  to,
  href,
  onClick,
  variant = 'primary', // 'primary' | 'dark' | 'outline' | 'ghost-light'
  className = '',
  type = 'button',
  external = false,
  ...rest
}) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleMouseMove = (event) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * 0.16;
    const y = (event.clientY - (rect.top + rect.height / 2)) * 0.18;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  const base =
    'inline-flex items-center justify-center gap-2.5 rounded-[3px] px-6 py-3.5 font-mono text-[12px] font-medium uppercase tracking-[0.14em] transition-all duration-300 ease-out cursor-pointer will-change-transform whitespace-nowrap';

  const variants = {
    primary:
      'bg-[#D9B66C] text-[#071412] border border-[#D9B66C] hover:bg-[#E4C684] hover:border-[#E4C684]',
    dark:
      'bg-[#0E221F] text-[#F4F2EC] border border-[#1F3D38] hover:border-[#D9B66C] hover:bg-[#D9B66C] hover:text-[#071412]',
    outline:
      'bg-transparent text-[#F4F2EC] border border-[#1F3D38] hover:border-[#D9B66C] hover:text-[#D9B66C]',
    'ghost-light':
      'bg-transparent text-[#F4F2EC] border border-[#F4F2EC]/25 hover:border-[#D9B66C] hover:bg-[#D9B66C] hover:text-[#071412]',
  };

  const combined = `${base} ${variants[variant] || variants.primary} ${className}`;

  if (to) {
    return (
      <Link
        ref={ref}
        to={to}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={combined}
        {...rest}
      >
        {children}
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
        className={combined}
        {...rest}
      >
        {children}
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
      className={combined}
      {...rest}
    >
      {children}
    </button>
  );
}
