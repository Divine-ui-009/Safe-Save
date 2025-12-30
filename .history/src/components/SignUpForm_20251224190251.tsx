import { Users, ArrowLeft, User, Mail, Phone, MapPin, Lock } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface SignUpFormProps {
  onSignUp: (accountType: 'member' | 'admin', userData: any) => void;
  onBack: () => void;
}

export function SignUpForm({ onSignUp, onBack }: SignUpFormProps) {
  const [accountType, setAccountType] = useState<'member' | 'admin'>('member');
  const [showGroupCode, setShowGroupCode] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [groupCode, setGroupCode] = useState('');
  const [groupName, setGroupName] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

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
      walletConnected: false,
      walletAddress: null,
      createdAt: new Date().toISOString(),
    };

    const existingUsers = JSON.parse(
      localStorage.getItem('safe_save_users') || '[]'
    );

    if (existingUsers.some((u: any) => u.email === email)) {
      toast.error('Email already registered');
      return;
    }

    existingUsers.push(userData);
    localStorage.setItem('safe_save_users', JSON.stringify(existingUsers));
    localStorage.setItem('safe_save_current_user', JSON.stringify(userData));

    if (accountType === 'member') {
      const pending = JSON.parse(
        localStorage.getItem('safe_save_pending_requests') || '[]'
      );

      pending.push({
        id: Date.now(),
        name: fullName,
        email,
        phone,
        groupCode: groupCode || 'N/A',
        requestDate: new Date().toDateString(),
      });

      localStorage.setItem(
        'safe_save_pending_requests',
        JSON.stringify(pending)
      );
    }

    toast.success('Account created successfully!', {
      description:
        accountType === 'admin'
          ? `Creating group: ${groupName}`
          : 'Proceeding to connect wallet',
    });

    // ✅ SIGN UP CALLBACK
    onSignUp(accountType, userData);

    // 🔐 CONNECT WALLET (navigation placeholder)
    setTimeout(() => {
      window.location.href = '/connect-wallet';
    }, 800);
  };

  const handleAccountTypeChange = (type: 'member' | 'admin') => {
    setAccountType(type);
    setShowGroupCode(type === 'member');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-indigo-50 flex flex-col p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8 mt-6">
        <button
          onClick={onBack}
          className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </button>
        <div>
          <h2 className="text-slate-800">Create Account</h2>
          <p className="text-slate-600 text-sm">
            Join or create a savings group
          </p>
        </div>
      </div>

      {/* LOGO */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl shadow-lg flex items-center justify-center mb-4">
          <Users className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-emerald-600">Safe-Save</h3>
      </div>

      {/* ACCOUNT TYPE */}
      <div className="mb-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => handleAccountTypeChange('member')}
          className={`p-4 rounded-2xl border-2 ${
            accountType === 'member'
              ? 'border-emerald-500 bg-emerald-50'
              : 'border-slate-200'
          }`}
        >
          Join a Group
        </button>

        <button
          type="button"
          onClick={() => handleAccountTypeChange('admin')}
          className={`p-4 rounded-2xl border-2 ${
            accountType === 'admin'
              ? 'border-purple-500 bg-purple-50'
              : 'border-slate-200'
          }`}
        >
          Create Group
        </button>
      </div>

      {/* FORM (UNCHANGED STRUCTURE) */}
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
        {/* 🔽 YOUR FULL FORM INPUTS STAY EXACTLY THE SAME 🔽 */}

        {/* Submit */}
        <button
          type="submit"
          className={`w-full text-white py-5 rounded-2xl shadow-lg ${
            accountType === 'admin'
              ? 'bg-gradient-to-r from-purple-500 to-purple-600'
              : 'bg-gradient-to-r from-emerald-500 to-emerald-600'
          }`}
        >
          {accountType === 'admin'
            ? 'Create Group & Connect Wallet'
            : 'Join Group & Connect Wallet'}
        </button>
      </form>
    </div>
  );
}
