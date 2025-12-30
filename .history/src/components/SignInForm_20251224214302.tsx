import { useState } from 'react';
import { ArrowLeft, Wallet, Mail, Lock } from 'lucide-react';
import { toast } from 'sonner';
import { WalletConnectForm } from './WalletConnectForm';

interface SignInFormProps {
  onBack: () => void;
}

export function SignInForm({ onBack }: SignInFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showWalletConnect, setShowWalletConnect] = useState(false);
  const [accountType, setAccountType] = useState<'member' | 'admin'>('member'); // will detect after login

  const handleWalletConnect = (userType: 'admin' | 'member') => {
    localStorage.setItem('safe_save_current_user_type', userType);

    if (userType === 'admin') {
      window.location.href = '/admin-dashboard';
    } else {
      window.location.href = '/dashboard';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Please enter your email and password');
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    // Check user in localStorage
    const users = JSON.parse(localStorage.getItem('safe_save_users') || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);

    if (!user) {
      toast.error('Invalid email or password');
      return;
    }

    // Save current user
    localStorage.setItem('safe_save_current_user', JSON.stringify(user));
    setAccountType(user.accountType);

    // Show WalletConnect
    setShowWalletConnect(true);
  };

  if (showWalletConnect) {
    return (
      <WalletConnectForm
        onBack={() => setShowWalletConnect(false)}
        onConnect={() => handleWalletConnect(accountType)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-indigo-50 flex flex-col p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8 mt-6">
        <button
          onClick={onBack}
          className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:shadow-lg transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </button>
        <div>
          <h2 className="text-slate-800">Sign In</h2>
          <p className="text-slate-600 text-sm">Access your Safe-Save account</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col space-y-4">
        {/* Email */}
        <div>
          <label className="text-slate-700 text-sm mb-2 block">Email Address</label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
              <Mail className="w-5 h-5 text-slate-400" />
            </div>
            <input
              type="email"
              placeholder="your@email.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border-2 border-slate-200 rounded-2xl focus:border-emerald-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="text-slate-700 text-sm mb-2 block">Password</label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
              <Lock className="w-5 h-5 text-slate-400" />
            </div>
            <input
              type="password"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border-2 border-slate-200 rounded-2xl focus:border-emerald-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Connect Wallet Button */}
        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white py-5 rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-all"
        >
          <Wallet className="w-5 h-5" /> Sign In & Connect Wallet
        </button>

        {/* Footer */}
        <p className="text-slate-400 text-sm mt-6 text-center">
          Don't have an account?{' '}
          <button type="button" onClick={onBack} className="text-emerald-600 hover:text-emerald-700">
            Sign Up
          </button>
        </p>
      </form>
    </div>
  );
}
