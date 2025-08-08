import React, { useState } from 'react';
import './Auth.css';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';

const ForgetPassword = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '',
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateStep1 = () => {
    if (!form.email.includes('@')) {
      setError('Enter a valid email');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (form.newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    if (form.newPassword !== form.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    if (!form.otp || form.otp.length < 4) {
      setError('Enter a valid OTP');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');

    if (step === 1) {
      if (validateStep1()) {
        try {
          await API.post('/auth/send-otp', { email: form.email });
          setStep(2);
          setInfo('OTP sent to your email');
        } catch (err) {
          setError(err.response?.data?.message || 'Failed to send OTP');
        }
      }
    } else if (step === 2) {
      if (validateStep2()) {
        try {
          await API.post('/auth/verify-otp', {
            email: form.email,
            otp: form.otp,
            newPassword: form.newPassword
          });
          setInfo('Password reset successful!');
          setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
          setError(err.response?.data?.message || 'Password reset failed');
        }
      }
    }
  };

  return (
    <div className="auth-container">
      <h2>Forget Password</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        {step === 1 && (
          <>
            <input
              type="email"
              name="email"
              placeholder="Enter your Email"
              value={form.email}
              onChange={handleChange}
            />
            <button type="submit">Send OTP</button>
          </>
        )}
        {step === 2 && (
          <>
            <input
              type="text"
              name="otp"
              placeholder="Enter OTP"
              value={form.otp}
              onChange={handleChange}
            />
            <input
              type="password"
              name="newPassword"
              placeholder="New Password"
              value={form.newPassword}
              onChange={handleChange}
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
            />
            <button type="submit">Submit</button>
            <button type="button" onClick={() => setStep(1)}>Resend OTP</button>
          </>
        )}
        <button type="button" onClick={() => navigate('/login')}>Go to Login</button>
        {error && <span className="error">{error}</span>}
        {info && <span style={{ color: 'green' }}>{info}</span>}
      </form>
    </div>
  );
};

export default ForgetPassword;