import { useState } from 'react';
import { toast } from 'sonner';

interface SignUpFormProps {
  onSignUp: (accountType: 'member' | 'admin', userData: any) => void;
  onBack: () => void;
  onWalletSignUp?: () => void; // ✅ wallet redirect hook
}

export function SignUpForm({
  onSignUp,
  onBack,
  onWalletSignUp,
}: SignUpFormProps) {
  const [accountType, setAccountType] = useState<'member' | 'admin'>('member');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const userData = {
        id: `user-${Date.now()}`,
        name,
        email,
        accountType,
        createdAt: new Date().toISOString(),
      };

      // 🔐 Save user locally (same logic style as your app)
      const key =
        accountType === 'admin'
          ? 'safe_save_admins'
          : 'safe_save_users';

      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      existing.push(userData);
      localStorage.setItem(key, JSON.stringify(existing));

      // 🔔 Notify app
      onSignUp(accountType, userData);

      toast.success('Account created successfully');

      // 🚀 SAME FLOW AS SIGN IN → CONNECT WALLET
      if (onWalletSignUp) {
        onWalletSignUp();
      }
    } catch (err) {
      console.error(err);
      toast.error('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto px-6 py-8">
      <h2 className="text-2xl font-semibold text-slate-900 mb-6">
        Create Account
      </h2>

      {/* Account type */}
      <div className="flex gap-2 mb-4">
        <button
          type="button"
          onClick={() => setAccountType('
