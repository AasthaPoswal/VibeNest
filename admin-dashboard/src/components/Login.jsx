import React, { useState } from 'react';

export default function Login({ onSignIn, onSignUp }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignIn = async (e) => {
    e.preventDefault();

    const trimmedEmail = username.trim();
    const trimmedPassword = password.trim();

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          username: trimmedEmail,
          password: trimmedPassword,
        }),
      });

      console.log("Sending:", {
        email: trimmedEmail,
        password: trimmedPassword,
      });

      const text = await response.text();
      console.log("Raw server response:", text);

      let data;
      try {
        data = JSON.parse(text);
        console.log("Parsed login response:", data); // Debug login response
      } catch (err) {
        console.error("JSON parse error:", err);
        setError("Invalid server response. Please try again.");
        return;
      }

      if (response.ok && data.message === "Login successful") {
        console.log("Login successful, passing to onSignIn:", {
          view: data.isAdmin ? "addashboard" : (data.first_time ? "voice" : "matchResult"),
          email: trimmedEmail,
          name: data.name || "Unknown User"
        });
        if (data.isAdmin) {
          onSignIn("addashboard", trimmedEmail, data.name || "Admin");
        } else {
          if (data.first_time) {
            onSignIn("voice", trimmedEmail, data.name || "Unknown User");
          } else {
            onSignIn("matchResult", trimmedEmail, data.name || "Unknown User");
          }
        }
      } else {
        setError(data.error || "Login failed");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-purple-500 to-purple-800">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <div className="flex justify-center mb-4 bg-purple-600 text-white p-2 rounded-t-lg">
          <h2 className="text-xl font-bold">Login Portal</h2>
        </div>
        <p className="text-center text-gray-500 mb-6">Secure login to your dashboard</p>
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold">Welcome Back</h3>
          <p className="text-gray-500">Please sign in to continue</p>
        </div>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
            Username or Email
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
            id="username"
            type="text"
            placeholder="Enter your username or email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label className="text-gray-700 text-sm font-bold mb-2 flex justify-between" htmlFor="password">
            <span>Password</span>
            <a className="text-purple-600 text-sm hover:underline" href="/">Forgot Password?</a>
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label className="flex items-center">
            <input className="mr-2 leading-tight" type="checkbox" />
            <span className="text-sm text-gray-700">Remember me</span>
          </label>
        </div>
        <button
          onClick={handleSignIn}
          className="w-full bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700"
        >
          Sign In
        </button>
        <p className="text-center text-gray-500 text-xs mt-4">This is a demo login page</p>
        <button
          onClick={onSignUp}
          className="w-full mt-4 bg-white text-purple-600 border border-purple-600 py-2 px-4 rounded hover:bg-purple-600 hover:text-white"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
