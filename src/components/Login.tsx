import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { authAPI } from '../services/api';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
        
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await authAPI.login(email, password);
      
      localStorage.setItem('token', response.accessToken);
      localStorage.setItem('user', JSON.stringify(response.user));
      
      navigate('/dashboard');
    } catch (error: any) {
      setError(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex align-items-center justify-content-center min-h-screen" 
         style={{ backgroundColor: '#f5f5f5' }}>
      
      {/* Compact Login Box */}
      <div className="surface-card p-6 shadow-4 border-round-lg" 
           style={{ width: '360px', maxWidth: '90vw' }}>
        
        {/* Logo/Title */}
        <div className="text-center mb-4">
          <i className="pi pi-users text-primary mb-2" 
             style={{ fontSize: '2.5rem' }}></i>
          <h3 className="text-900 font-medium mb-1">Sign In</h3>
          <p className="text-600 text-sm m-0">to continue to Candidate Tracker</p>
        </div>

        {/* Error Message */}
        {error && (
          <Message severity="error" text={error} className="w-full mb-3" />
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="flex flex-column gap-3">
          
          {/* Email Field */}
          <div className="field">
            <InputText
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full p-3"
              disabled={loading}
            />
          </div>

          {/* Password Field */}
          <div className="field">
            <Password
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full"
              inputClassName="w-full p-3"
              toggleMask
              feedback={false}
              disabled={loading}
            />
          </div>

          {/* Login Button */}
          <Button
            type="submit"
            label="Sign In"
            className="w-full p-3 text-lg"
            loading={loading}
            disabled={loading}
            style={{ marginTop: '0.5rem' }}
          />
        </form>

        {/* Footer */}
        <div className="text-center mt-4">
          <p className="text-600 text-sm m-0">
            Need access? Contact your administrator
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;