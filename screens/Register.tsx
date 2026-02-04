import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { User, Mail, Lock, ArrowLeft, Phone } from 'lucide-react';

interface RegisterProps {
  onRegister: () => void;
  onNavigateToLogin: () => void;
}

export const Register: React.FC<RegisterProps> = ({ onRegister, onNavigateToLogin }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.password) {
        onRegister();
    }
  };

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col max-w-md mx-auto animate-in slide-in-from-right duration-300">
      <div className="pt-2 mb-6">
        <button 
          onClick={onNavigateToLogin}
          className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Create Account</h1>
        <p className="text-slate-500">Join us to start ordering your favorites.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Full Name"
          placeholder="John Doe"
          icon={<User size={18} />}
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          required
        />
        <Input
          label="Email or Phone"
          placeholder="user@example.com"
          icon={<Mail size={18} />}
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          required
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          icon={<Lock size={18} />}
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
          required
        />

        <div className="pt-4">
          <Button fullWidth size="lg" type="submit">
            Sign Up
          </Button>
        </div>
      </form>

      <p className="mt-8 text-center text-xs text-slate-400 leading-relaxed px-4">
        By signing up, you agree to our <button className="text-primary-600 font-semibold">Terms of Service</button> and <button className="text-primary-600 font-semibold">Privacy Policy</button>.
      </p>

      <div className="mt-auto py-6 flex justify-center gap-1 text-sm border-t border-slate-50">
        <span className="text-slate-600">Already have an account?</span>
        <button onClick={onNavigateToLogin} className="font-bold text-primary-600 hover:text-primary-700">
          Sign In
        </button>
      </div>
    </div>
  );
};