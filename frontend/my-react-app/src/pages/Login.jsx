import React, { useState } from "react";

// Responsive Login Component (Tailwind CSS)
// Usage: drop this file into your React app (e.g. src/components/LoginForm.jsx)
// Make sure Tailwind CSS is configured in your project.

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!email) errs.email = "Email required";
    else if (!/^[\w-.]+@[\w-]+\.[a-zA-Z]{2,}$/.test(email)) errs.email = "Enter a valid email";
    if (!password) errs.password = "Password required";
    else if (password.length < 6) errs.password = "Password must be at least 6 characters";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    // Simulate login request (replace with API call)
    setTimeout(() => {
      setLoading(false);
      alert("Logged in (demo). Replace this with real auth flow.");
    }, 900);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left: Illustration / branding (hidden on small screens) */}
        <div className="hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-indigo-600 to-blue-500 text-white p-8">
          <div className="text-4xl font-bold mb-2">Welcome Back</div>
          <p className="mb-6 text-center max-w-xs">Sign in to continue to your dashboard. Fast, secure and responsive UI built with React + Tailwind.</p>
          <div className="w-44 h-44 rounded-xl bg-white/10 flex items-center justify-center">
            {/* Placeholder for logo or illustration */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-20 h-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11c0 4-3 7-3 7h6s-3-3-3-7a3 3 0 10-0 0z" />
            </svg>
          </div>
        </div>

        {/* Right: Form */}
        <div className="p-8 md:p-12">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">Sign in to your account</h2>
            <p className="text-sm text-gray-500">Enter your credentials to access the dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-transparent ${errors.email ? 'border-red-500' : ''}`}
                placeholder="you@example.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && <p id="email-error" className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
              <div className="mt-1 relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`block w-full rounded-md border-gray-300 shadow-sm pr-10 focus:ring-2 focus:ring-indigo-400 focus:border-transparent ${errors.password ? 'border-red-500' : ''}`}
                  placeholder="Enter your password"
                  aria-invalid={!!errors.password}
                  aria-describedby={errors.password ? 'password-error' : undefined}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-sm"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && <p id="password-error" className="mt-1 text-xs text-red-600">{errors.password}</p>}
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center text-sm">
                <input type="checkbox" className="h-4 w-4 text-indigo-600 border-gray-300 rounded" />
                <span className="ml-2 text-gray-600">Remember me</span>
              </label>

              <a href="#" className="text-sm text-indigo-600 hover:underline">Forgot password?</a>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex justify-center items-center gap-2 rounded-md px-4 py-2 bg-indigo-600 text-white font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-60"
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </div>

            <div className="flex items-center justify-center text-sm text-gray-400">
              <span className="px-2 bg-white">or continue with</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button type="button" className="flex items-center justify-center rounded-md border py-2 text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor"><path d="M21.35 11.1h-9.18v2.92h5.26c-.23 1.52-1.48 4.45-5.26 4.45-3.16 0-5.73-2.6-5.73-5.8s2.57-5.8 5.73-5.8c1.8 0 3.01.77 3.7 1.42l2.53-2.45C17.12 4.2 15.3 3.2 12.17 3.2 7.03 3.2 3 7.49 3 12.55s4.03 9.35 9.17 9.35c5.28 0 8.77-3.7 8.77-8.92 0-.6-.07-1.06-.59-1.88z"/></svg>
                Google
              </button>

              <button type="button" className="flex items-center justify-center rounded-md border py-2 text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 5 3.66 9.12 8.44 9.88v-6.99H8.9v-2.89h1.54V9.4c0-1.52.9-2.36 2.28-2.36.66 0 1.34.12 1.34.12v1.48h-.76c-.75 0-.98.47-.98.95v1.15h1.67l-.27 2.89h-1.4V21.9C18.34 21.12 22 17 22 12z"/></svg>
                Facebook
              </button>
            </div>

            <p className="text-sm text-center text-gray-500">Don't have an account? <a href="#" className="text-indigo-600 hover:underline">Sign up</a></p>
          </form>

          <footer className="mt-6 text-xs text-gray-400 text-center">
            © {new Date().getFullYear()} Your Company. All rights reserved.
          </footer>
        </div>
      </div>
    </div>
  );
}
