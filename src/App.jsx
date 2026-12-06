import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import ScrollToTop from './components/ScrollToTop';
import Home from '@/pages/Home';
import AdminLogin from '@/pages/AdminLogin';
import AdminDashboard from '@/pages/AdminDashboard';
import PromoPage from '@/pages/PromoPage';
import { AdminAuthProvider } from '@/lib/AdminAuthContext';

function App() {
  return (
    <QueryClientProvider client={queryClientInstance}>
      <AdminAuthProvider>
        <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/promo" element={<PromoPage />} />
          <Route path="/admin/foto" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
        </Router>
      </AdminAuthProvider>
      <Toaster />
    </QueryClientProvider>
  )
}

export default App
