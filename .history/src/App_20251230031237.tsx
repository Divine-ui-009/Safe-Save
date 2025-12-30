import { useState } from 'react';
import { Toaster } from 'sonner';
import { LoginScreen } from './components/LoginScreen';
import { SignInForm } from './components/SignInForm';
import { AdminSignInForm } from './components/AdminSignInForm';
import { WalletConnectForm } from './components/WalletConnectForm';
import { Dashboard } from './components/Dashboard';
import { BottomNav } from './components/BottomNav';
import { AdminLayout } from './components/AdminLayout';
import { AdminHome } from './components/AdminHome';
import { AdminSavings } from './components/AdminSavings';
import { AdminLoans } from './components/AdminLoans';
import { AdminInvestments } from './components/AdminInvestments';
import { AdminMembers } from './components/AdminMembers';
import { AdminAlerts } from './components/AdminAlerts';

// ✅ storage
import { getCurrentUser } from './components/data/userStorage';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<'member' | 'admin'>('member');
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [adminScreen, setAdminScreen] = useState<'home' | 'savings' | 'loans' | 'investments' | 'members' | 'alerts'>('home');
  const [showAdminSignIn, setShowAdminSignIn] = useState(false);

  // ✅ Member login: always via wallet
  const handleMemberLogin = () => {
    const user = getCurrentUser();
    if (!user) return;
    setUserType('member');
    setIsLoggedIn(true);
  };

  // ✅ Admin login
  const handleAdminLogin = () => {
    setUserType('admin');
    setIsLoggedIn(true);
    setShowAdminSignIn(false);
  };

  // ✅ Show admin login
  const handleShowAdminSignIn = () => setShowAdminSignIn(true);

  // ✅ Navigate member screens
  const handleNavigate = (screen: string) => setActiveScreen(screen);

  // ✅ LOGIN FLOW
  if (!isLoggedIn) {
    if (showAdminSignIn) {
      return <AdminSignInForm onSignIn={handleAdminLogin} onBack={() => setShowAdminSignIn(false)} />;
    }

    // Default login screen now goes straight to wallet login
    return <SignInForm onSignIn={handleMemberLogin} onBack={() => {}} />;
  }

  // ✅ ADMIN DASHBOARD
  if (userType === 'admin') {
    return (
      <>
        <Toaster position="top-center" richColors />
        <div className="min-h-screen bg-slate-50">
          <div className="max-w-md mx-auto bg-white min-h-screen relative shadow-xl">
            <AdminLayout activeScreen={adminScreen} onNavigate={setAdminScreen}>
              {adminScreen === 'home' && <AdminHome onNavigate={setAdminScreen} />}
              {adminScreen === 'savings' && <AdminSavings />}
              {adminScreen === 'loans' && <AdminLoans />}
              {adminScreen === 'investments' && <AdminInvestments />}
              {adminScreen === 'members' && <AdminMembers />}
              {adminScreen === 'alerts' && <AdminAlerts />}
            </AdminLayout>
          </div>
        </div>
      </>
    );
  }

  // ✅ MEMBER DASHBOARD
  return (
    <>
      <Toaster position="top-center" richColors />
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-md mx-auto bg-white min-h-screen relative shadow-xl">
          {activeScreen === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
          <BottomNav activeScreen={activeScreen} onNavigate={handleNavigate} />
        </div>
      </div>
    </>
  );
}
