import React, { useState } from "react";

export default function RegisterForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const errs = {};

    if (!form.name.trim()) errs.name = "Name is required";

    if (!form.email) errs.email = "Email is required";
    else if (!/^[\w-.]+@[\w-]+\.[a-zA-Z]{2,}$/.test(form.email)) errs.email = "Enter valid email";

    if (!form.password) errs.password = "Password required";
    else if (form.password.length < 6) errs.password = "Minimum 6 characters";

    if (!form.confirmPassword) errs.confirmPassword = "Confirm password required";
    else if (form.confirmPassword !== form.password) errs.confirmPassword = "Passwords do not match";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("Registered successfully (demo). Replace with API call.");
    }, 900);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left Section */}
        <div className="hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-pink-500 to-rose-600 text-white p-8">
          <h2 className="text-4xl font-bold mb-2">Create Account</h2>
          <p className="max-w-xs text-center mb-4">Join us and get access to an amazing dashboard. Fully responsive React + Tailwind UI.</p>
          <div className="w-44 h-44 bg-white/10 rounded-xl flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-20 h-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14c4.418 0 8-1.79 8-4s-3.582-4-8-4-8 1.79-8 4 3.582 4 8 4zm0 2c-4.418 0-8 1.79-8 4v1h16v-1c0-2.21-3.582-4-8-4z" />
            </svg>
          </div>
        </div>

        {/* Right Section – Form */}
        <div className="p-8 md:p-12">
          <h2 className="text-2xl font-semibold mb-1">Register</h2>
          <p className="text-sm text-gray-500 mb-6">Fill the details below to create your account.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter full name"
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-rose-400 focus:border-transparent ${errors.name ? 'border-red-500' : ''}`}
              />
              {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-rose-400 focus:border-transparent ${errors.email ? 'border-red-500' : ''}`}
              />
              {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter password"
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-rose-400 focus:border-transparent ${errors.password ? 'border-red-500' : ''}`}
              />
              {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-rose-400 focus:border-transparent ${errors.confirmPassword ? 'border-red-500' : ''}`}
              />
              {errors.confirmPassword && <p className="text-xs text-red-600 mt-1">{errors.confirmPassword}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-rose-600 text-white py-2 rounded-md hover:bg-rose-700 font-medium disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Register"}
            </button>

            <p className="text-sm text-center text-gray-500">Already have an account? <a href="#" className="text-rose-600 hover:underline">Login</a></p>
          </form>
        </div>
      </div>
    </div>
  );
}