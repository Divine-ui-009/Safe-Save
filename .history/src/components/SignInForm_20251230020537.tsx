import { useState } from 'react';
import { SignInForm } from './SignInForm';
import { getCurrentUser } from './data/userStorage';

// Dummy pages
function WelcomePage({ onStart }: { onStart: () => void }) {
  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl mb-4">Welcome to Safe-Save</h1>
      <button
        onClick={onStart}
        className="px-4 py-2 bg-emerald-500 text-white rounded-lg"
      >
        Sign In
      </button>
    </div>
  );
}

function AdminHome({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl mb-4">Admin Dashboard</h1>
      <button
        onClick={onLogout}
        className="px-4 py-2 bg-red-500 text-white rounded-lg"
      >
        Logout
      </button>
    </div>
  );
}

function UserDashboard({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl mb-4">Member Dashboard</h1>
      <button
        onClick={onLogout}
        className="px-4 py-2 bg-red-500 text-white rounded-lg"
      >
        Logout
      </button>
    </div>
  );
}

// Parent App Component
export default function App() {
  const [activePage, setActivePage] = useState('welcome'); // 'welcome' | 'signIn' | 'adminHome' | 'dashboard'

  const handleStartSignIn = () => setActivePage('signIn');

  const handleSignIn = () => {
    const user = getCurrentUser();
    if (!user) return;

    console.log('Signed in user:', user); // debug

    if (user.accountType === 'admin') {
      setActivePage('adminHome');
    } else if (user.accountType === 'member') {
      setActivePage('dashboard');
    } else {
      console.warn('Unknown user type:', user.accountType);
    }
  };

  const handleBack = () => setActivePage('welcome');

  const handleLogout = () => {
    setActivePage('welcome');
  };

  return (
    <>
      {activePage === 'welcome' && <WelcomePage onStart={handleStartSignIn} />}
      {activePage === 'signIn' && (
        <SignInForm onSignIn={handleSignIn} onBack={handleBack} />
      )}
      {activePage === 'adminHome' && <AdminHome onLogout={handleLogout} />}
      {activePage === 'dashboard' && <UserDashboard onLogout={handleLogout} />}
    </>
  );
}
