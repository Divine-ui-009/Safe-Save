import { useState } from 'react';
import { ArrowLeft, Wallet } from 'lucide-react';
import { WalletConnectForm } from './WalletConnectForm';
import { setCurrentUser } from './data/userStorage';

interface SignInFormProps {
  onSignIn: () => void;
  onBack: () => void;
}

export function SignInForm({ onSignIn, onBack }: SignInFormProps) {
  const [showWalletConnect, setShowWalletConnect] = useState(false);

  // ✅ Unified sign-in: wallet or member login
  const handleWalletSignIn = (accountType: 'admin' | 'member') => {
    const walletUser = { email: `${accountType}@wallet.com`, accountType };
    setCurrentUser(walletUser); // save to storage
    onSignIn(); // redirect to dashboard
  };

  if (showWalletConnect) {
    return (
      <WalletConnectForm
        onConnect={handleWalletSignIn}
        onBack={() => setShowWalletConnect(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-indigo-50 flex flex-col items-center justify-center p-6">
      <h2 className="text-emerald-600 text-2xl mb-6">Welcome Back</h2>

      {/* Main Sign In Button now opens WalletConnect */}
      <button
        onClick={() => setShowWalletConnect(true)}
        className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-green-600 text-white py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all"
      >
        <Wallet className="w-5 h-5" />
        <span>Sign In with Wallet</span>
      </button>

      <button
        onClick={onBack}
        className="mt-6 text-slate-600 hover:text-slate-800 transition-colors"
      >
        Back
      </button>
    </div>
  );
}
