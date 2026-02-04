import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Mail, Lock } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
  onNavigateToRegister: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, onNavigateToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login logic
    if (email && password) {
      onLogin();
    }
  };

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col justify-center max-w-md mx-auto animate-in fade-in duration-500">
      <div className="mb-10 text-center">
        <div className="w-20 h-20 bg-primary-50 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-primary-100">
          <span className="text-4xl">🍔</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-3">Welcome Back</h1>
        <p className="text-slate-500">Sign in to continue your tasty journey.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Email or Phone"
          type="text"
          placeholder="user@example.com"
          icon={<Mail size={18} />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <div>
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            icon={<Lock size={18} />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className="flex justify-end mt-2">
            <button type="button" className="text-xs font-semibold text-primary-600 hover:text-primary-700">
              Forgot Password?
            </button>
          </div>
        </div>

        <Button fullWidth size="lg" type="submit" className="mt-2">
          Sign In
        </Button>
      </form>

      <div className="mt-8 flex flex-col gap-4 text-center">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-100"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-2 text-slate-400">Or continue with</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
             <button className="flex items-center justify-center gap-2 py-2.5 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                <span className="text-lg">G</span> <span className="text-sm font-semibold text-slate-600">Google</span>
             </button>
             <button className="flex items-center justify-center gap-2 py-2.5 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                <span className="text-lg"></span> <span className="text-sm font-semibold text-slate-600">Apple</span>
             </button>
        </div>

        <div className="mt-4 text-sm">
          <span className="text-slate-500">Don't have an account? </span>
          <button onClick={onNavigateToRegister} className="font-bold text-primary-600 hover:text-primary-700">
             Create Account
          </button>
        </div>
      </div>
    </div>
  );
};