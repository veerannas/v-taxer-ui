import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiArrowRight, FiUser, FiShield } from 'react-icons/fi';
import './AuthPages.css';
import { BASE_URL } from '../config';

const LoginPage = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [forgotPassword, setForgotPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoginError('');
  setIsLoading(true);

  if (!email || !password) {
    setLoginError('Please enter both email and password');
    setIsLoading(false);
    return;
  }

  try {
    const response = await fetch(
      type === 'admin'
        ? `${BASE_URL}/api/admin/login`
        : `${BASE_URL}/api/customer/login`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      }
    );

    console.log("Login response status:", response.status);

    if (!response.ok) {
      const errorMessage = await response.text();
      console.error("Error message:", errorMessage);
      setLoginError(errorMessage || 'Login failed. Please check your credentials.');
      setIsLoading(false);  // ✅ stop loading spinner on failure
      return;
    }

    const data = await response.json();
    console.log('✅ Admin Login Data:', data); 

    setIsLoading(false);

if (type === 'customer') {
  localStorage.setItem('userEmail', data.email);
  localStorage.setItem('userName', data.name || '');
  localStorage.setItem('token', data.token || '');
  localStorage.setItem('userType', 'customer');
  navigate('/customer-dashboard/personal-info');
} else if (type === 'admin') {
  localStorage.setItem('adminEmail', data.email);
  localStorage.setItem('adminInfo', JSON.stringify(data));
  localStorage.setItem('isAuthenticated', 'true');
  navigate('/admin-dashboard/dashboard');
}


  } catch (error) {
    console.error("Network or server error:", error.message);
    setLoginError("Could not connect to server. Please check if backend is running.");
    setIsLoading(false);  // ✅ ensure spinner stops on error
  }
};


  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoginError('');

    if (!email) {
      setLoginError('Please enter your email address');
      return;
    }

    try {
      setIsLoading(true);
      // Simulated delay; replace with actual backend API if needed
      await new Promise((resolve) => setTimeout(resolve, 1000));
      alert(`Password reset link sent to ${email}`);
      setForgotPassword(false);
    } catch (error) {
      setLoginError('Failed to send reset link. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <div className="auth-icon">
            {type === 'admin' ? <FiShield size={32} /> : <FiUser size={32} />}
          </div>
          <h1>{type === 'admin' ? 'Admin Login' : 'Customer Login'}</h1>
          <p>Please enter your credentials to access your account</p>
        </div>

        {loginError && (
          <div className="auth-error">
            {loginError}
          </div>
        )}

        {forgotPassword ? (
          <form onSubmit={handleForgotPassword} className="auth-form">
            <div className="input-group">
              <FiMail className="input-icon" />
              <input
                type="email"
                placeholder="Your Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
            <button
              type="submit"
              className="auth-submit-btn"
              disabled={isLoading}
            >
              {isLoading ? 'Sending...' : 'Send Reset Link'} <FiArrowRight />
            </button>
            <p className="auth-switch">
              Remember your password?{' '}
              <button
                type="button"
                className="auth-switch-btn"
                onClick={() => setForgotPassword(false)}
                disabled={isLoading}
              >
                Login
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="input-group">
              <FiMail className="input-icon" />
              <input
                type="email"
                placeholder="Email Address *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
            <div className="input-group">
              <FiLock className="input-icon" />
              <input
                type="password"
                placeholder="Password *"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <div className="remember-forgot">
              <label className="remember-me">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={isLoading}
                />
                Remember me
              </label>
              <button
                type="button"
                className="forgot-password"
                onClick={() => setForgotPassword(true)}
                disabled={isLoading}
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={isLoading}
            >
              {isLoading ? 'Logging in...' : 'Login'} <FiArrowRight />
            </button>

            {type !== 'admin' && (
              <p className="auth-switch">
                Don't have an account?{' '}
                <button
                  type="button"
                  className="auth-switch-btn"
                  onClick={() => navigate('/register')}
                  disabled={isLoading}
                >
                  Sign Up
                </button>
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
