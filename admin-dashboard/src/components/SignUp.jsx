import React, { useState } from 'react';

export default function SignUp({ onLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSignUp = async () => {
    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }
    if (!termsAccepted) {
      setError('You must agree to the Terms of Service and Privacy Policy');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();
      if (response.ok) {
        setSuccess('Account created successfully! Please log in.');
        setError('');
        setName('');
        setEmail('');
        setPassword('');
        setTermsAccepted(false);
      } else {
        setError(data.error || 'Signup failed');
        setSuccess('');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      setSuccess('');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-100 to-white">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <div className="flex justify-center mb-4 bg-purple-600 text-white p-2 rounded-t-lg">
          <h2 className="text-xl font-bold">Create Account</h2>
        </div>
        <p className="text-center text-gray-500 mb-6">Join our community today</p>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        {success && <p className="text-green-500 text-center mb-4">{success}</p>}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="fullName">
            Full Name
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="fullName"
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
            Email Address
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="email"
            type="email"
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
            Password
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <p className="text-gray-600 text-xs mt-1">Must be at least 8 characters</p>
        </div>
        <div className="mb-4">
          <label className="flex items-center">
            <input
              className="mr-2 leading-tight"
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
            />
            <span className="text-sm text-gray-700">I agree to the Terms of Service and Privacy Policy</span>
          </label>
        </div>
        <button
          onClick={handleSignUp}
          className="w-full bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700 focus:outline-none focus:shadow-outline"
        >
          Sign Up
        </button>
        <p className="text-center text-gray-500 text-xs mt-4">
          Already have an account?{' '}
          <button onClick={onLogin} className="text-purple-600 hover:underline">Log in</button>
        </p>
        <div className="text-center mt-4">
          <p>Or continue with</p>
          <div className="flex justify-center space-x-4 mt-2">
            <button className="bg-gray-200 text-gray-700 py-2 px-4 rounded hover:bg-gray-300">
              <span>Google</span>
            </button>
            <button className="bg-gray-200 text-gray-700 py-2 px-4 rounded hover:bg-gray-300">
              <span>Facebook</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}