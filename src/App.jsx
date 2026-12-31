import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { MotionConfig } from 'framer-motion';

import { SiteDataProvider } from './context/SiteDataContext';
import { AuthProvider } from './context/AuthContext';
import { SmoothScrollProvider } from './components/editorial/SmoothScrollProvider';
import { Preloader } from './components/editorial/Preloader';
import { PublicLayout } from './components/layout/PublicLayout';
import { ProtectedRoute } from './components/admin/ProtectedRoute';
import { AdminLayout } from './components/admin/AdminLayout';

// Public Pages
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

// Admin Pages
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminLeadsPage } from './pages/admin/AdminLeadsPage';
import { AdminProjectsPage } from './pages/admin/AdminProjectsPage';
import { AdminServicesPage } from './pages/admin/AdminServicesPage';
import { AdminPricingPage } from './pages/admin/AdminPricingPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';

function LegacyWorkRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/projects/${slug}`} replace />;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <SiteDataProvider>
          <BrowserRouter>
            <Preloader />
            <SmoothScrollProvider>
              <Routes>
                {/* Public Website */}
                <Route element={<PublicLayout />}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/plans" element={<PricingPage />} />
                  <Route path="/pricing" element={<Navigate to="/plans" replace />} />
                  <Route path="/projects" element={<WorkPage />} />
                  <Route path="/projects/:slug" element={<CaseStudyPage />} />
                  <Route path="/work" element={<Navigate to="/projects" replace />} />
                  <Route path="/work/:slug" element={<LegacyWorkRedirect />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />

                  {/* Legal Pages */}
                  <Route path="/terms" element={<LegalPage type="terms" />} />
                  <Route path="/privacy" element={<LegalPage type="privacy" />} />
                  <Route path="/refund" element={<LegalPage type="refund" />} />
                </Route>

                {/* Admin Login */}
                <Route path="/admin/login" element={<AdminLoginPage />} />

                {/* Protected Admin Panel */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <AdminLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<AdminDashboardPage />} />
                  <Route path="leads" element={<AdminLeadsPage />} />
                  <Route path="projects" element={<AdminProjectsPage />} />
                  <Route path="services" element={<AdminServicesPage />} />
                  <Route path="pricing" element={<AdminPricingPage />} />
                  <Route path="settings" element={<AdminSettingsPage />} />
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </SmoothScrollProvider>

            <Toaster
              position="bottom-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#2A4B33',
                  color: '#FFFFFF',
                  border: '1px solid #1F3826',
                  borderRadius: '12px',
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  fontSize: '14px',
                },
                success: {
                  iconTheme: { primary: '#F5A623', secondary: '#1A1A1A' },
                },
              }}
            />
          </BrowserRouter>
        </SiteDataProvider>
      </AuthProvider>
    </MotionConfig>
  );
}
