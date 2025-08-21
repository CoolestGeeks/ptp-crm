import React, { useState } from 'react';
import { LogIn, Eye, EyeOff, AlertCircle } from 'lucide-react';
import type { LoginCredentials, AuthUser } from '../types';
import { demoAdminUser, demoUser } from '../data/mockData';

interface LoginViewProps {
  onLogin: (user: AuthUser) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      // Demo login logic
      if (credentials.email === 'admin@example.com' && credentials.password === 'admin123') {
        onLogin(demoAdminUser);
      } else if (credentials.email === 'user@example.com' && credentials.password === 'user123') {
        onLogin(demoUser);
      } else {
        setError('ایمیل یا رمز عبور اشتباه است');
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleQuickLogin = (type: 'admin' | 'user') => {
    if (type === 'admin') {
      setCredentials({ email: 'admin@example.com', password: 'admin123' });
    } else {
      setCredentials({ email: 'user@example.com', password: 'user123' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-secondary flex items-center justify-center p-4">
      <div className="surface-1 rounded-2xl elevation-4 p-8 w-full max-w-md border outline-variant">
        <div className="text-center mb-8">
          <div className="w-20 h-20 primary-container rounded-full flex items-center justify-center mx-auto mb-6">
            <LogIn size={36} className="text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-on-surface">ورود به سیستم</h1>
          <p className="text-on-surface-variant mt-2">PTP Holdings - مدیریت پروژه و همکاری تیمی</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-on-surface mb-3">
              ایمیل
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={credentials.email}
              onChange={handleInputChange}
              className="w-full px-4 py-4 surface-2 border outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all duration-300 text-on-surface placeholder-on-surface-variant"
              placeholder="example@email.com"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-on-surface mb-3">
              رمز عبور
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={credentials.password}
                onChange={handleInputChange}
                className="w-full px-4 py-4 pr-12 surface-2 border outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all duration-300 text-on-surface placeholder-on-surface-variant"
                placeholder="رمز عبور خود را وارد کنید"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-3 error-container text-on-error-container p-4 rounded-xl border error">
              <AlertCircle size={20} />
              <span className="text-sm font-medium">{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full primary text-on-primary py-4 rounded-xl font-medium hover:opacity-90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed elevation-2 hover:elevation-3"
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-3">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                در حال ورود...
              </div>
            ) : (
              'ورود به سیستم'
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t outline-variant">
          <p className="text-sm text-on-surface-variant text-center mb-4">ورود سریع (دمو):</p>
          <div className="space-y-3">
            <button
              onClick={() => handleQuickLogin('admin')}
              className="w-full surface-2 text-on-surface py-3 rounded-xl text-sm hover:surface-3 transition-colors"
            >
              ورود به عنوان مدیر (admin@example.com)
            </button>
            <button
              onClick={() => handleQuickLogin('user')}
              className="w-full surface-2 text-on-surface py-3 rounded-xl text-sm hover:surface-3 transition-colors"
            >
              ورود به عنوان کاربر (user@example.com)
            </button>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-on-surface-variant">
            رمزهای عبور: admin123 / user123
          </p>
        </div>
      </div>
    </div>
  );
};
