import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingWhatsApp } from '../studio/FloatingWhatsApp';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function PublicLayout() {
  const { pathname } = useLocation();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#1A1A1A]">
      <Navbar />
      <motion.main
        key={pathname}
        initial={
          reducedMotion
            ? false
            : { opacity: 0, clipPath: 'inset(0% 0% 4% 0%)', y: 10 }
        }
        animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        <Outlet />
      </motion.main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
