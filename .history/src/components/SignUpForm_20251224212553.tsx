import { Users, ArrowLeft, User, Mail, Phone, MapPin, Lock } from 'lucide-react'; 
import { useState } from 'react';
import { toast } from 'sonner';
import { WalletConnectForm } from './WalletConnectForm';

interface SignUpFormProps {
  onSignUp: (accountType: 'member' | 'admin', userData: any) => void;
  onBack: () => void;
}

export function SignUpForm({ onSignUp, onBack }: SignUpFormProps) {
  const [accountType, setAccountType] = useState<'member' | 'admin'>('member');
  const [showGroupCode, setShowGroupCode] = useState(true);
  const [showWalletConnect, setShowWalletConnect] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [groupCode, setGroupCode] = useState('');
  const [groupName, setGroupName] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // This will be called after wallet connects
  const handleWalletConnect = () => {
    const currentUser = JSON.parse(localStorage.getItem('safe_save_current_user') || '{}');
    if (currentUser.accountType === 'admin') {
      window.location.href = '/admin-dashboard';
    } else {
      window.location.href = '/dashboard';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!fullName || !email || !password || !confirmPassword || !phone || !location) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!agreedToTerms) {
      toast.error('Please agree to the terms and conditions');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (phone.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }

    if (accountType === 'admin' && !groupName) {
      toast.error('Please enter a group name to create');
      return;
    }

    const userData = {
      fullName,
      email,
      password,
      phone,
      location,
      accountType,
      groupCode: accountType === 'member' ? groupCode : undefined,
      groupName: accountType === 'admin' ? groupName : undefined,
      walletBalance: 0,
      savings: 0,
      loans: [],
      createdAt: new Date().toISOString()
    };

    const existingUsers = JSON.parse(localStorage.getItem('safe_save_users') || '[]');
    const emailExists = existingUsers.some((user: any) => user.email === email);
    if (emailExists) {
      toast.error('Email already registered');
      return;
    }

    existingUsers.push(userData);
    localStorage.setItem('safe_save_users', JSON.stringify(existingUsers));
    localStorage.setItem('safe_save_current_user', JSON.stringify(userData));

    if (accountType === 'member') {
      const pendingRequests = JSON.parse(localStorage.getItem('safe_save_pending_requests') || '[]');
      const newRequest = {
        id: Date.now(),
        name: fullName,
        email,
        phone,
        requestDate: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        groupCode: groupCode || 'N/A',
      };
      pendingRequests.push(newRequest);
      localStorage.setItem('safe_save_pending_requests', JSON.stringify(pendingRequests));
    }

    toast.success('Account created successfully!', {
      description: accountType === 'member' 
        ? (groupCode ? `Joining group with code: ${groupCode}` : 'Ready to join a savings group!')
        : `Creating group: ${groupName}`
    });

    onSignUp(accountType, userData);

    // Show wallet connect form
    setShowWalletConnect(true);
  };

  const handleAccountTypeChange = (type: 'member' | 'admin') => {
    setAccountType(type);
    setShowGroupCode(type === 'member');
  };

  if (showWalletConnect) {
    return <WalletConnectForm onConnect={handleWalletConnect} onBack={() => setShowWalletConnect(false)} />;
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
          <h2 className="text-slate-800">Create Account</h2>
          <p className="text-slate-600 text-sm">Join or create a savings group</p>
        </div>
      </div>

      {/* Logo Section */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl shadow-lg flex items-center justify-center mb-4">
          <Users className="w-10 h-10 text-white" strokeWidth={2.5} />
        </div>
        <h3 className="text-emerald-600 mb-1">Safe-Save</h3>
        <p className="text-slate-600 text-sm text-center max-w-xs">
          Fill in your details to get started
        </p>
      </div>

      {/* Account Type Selection */}
      <div className="mb-6">
        <p className="text-slate-700 text-sm mb-3">I want to:</p>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleAccountTypeChange('member')}
            className={`p-4 rounded-2xl border-2 transition-all ${
              accountType === 'member'
                ? 'border-emerald-500 bg-emerald-50'
                : 'border-slate-200 bg-white'
            }`}
          >
            <Users className={`w-6 h-6 mx-auto mb-2 ${
              accountType === 'member' ? 'text-emerald-600' : 'text-slate-400'
            }`} />
            <p className={`text-sm ${
              accountType === 'member' ? 'text-emerald-700' : 'text-slate-600'
            }`}>
              Join a Group
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleAccountTypeChange('admin')}
            className={`p-4 rounded-2xl border-2 transition-all ${
              accountType === 'admin'
                ? 'border-purple-500 bg-purple-50'
                : 'border-slate-200 bg-white'
            }`}
          >
            <User className={`w-6 h-6 mx-auto mb-2 ${
              accountType === 'admin' ? 'text-purple-600' : 'text-slate-400'
            }`} />
            <p className={`text-sm ${
              accountType === 'admin' ? 'text-purple-700' : 'text-slate-600'
            }`}>
              Create Group
            </p>
          </button>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
        {/* ... All your existing input fields (Full Name, Email, Password, Confirm Password, Phone, Location, Group Code, Group Name) */}
        {/* ... Terms checkbox */}
        <button
          type="submit"
          className={`w-full text-white py-5 rounded-2xl shadow-lg transition-all ${
            accountType === 'admin'
              ? 'bg-gradient-to-r from-purple-500 to-purple-600 shadow-purple-200 hover:shadow-xl hover:shadow-purple-300'
              : 'bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-emerald-200 hover:shadow-xl hover:shadow-emerald-300'
          }`}
        >
          {accountType === 'admin' ? 'Create Group & Connect Wallet' : 'Join Group & Connect Wallet'}
        </button>

        {/* Footer */}
        <p className="text-slate-400 text-sm mt-6 text-center">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onBack}
            className="text-emerald-600 hover:text-emerald-700"
          >
            Sign In
          </button>
        </p>
      </form>
    </div>
  );
}
