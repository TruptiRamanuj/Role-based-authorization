
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User, Mail, LockKeyhole, Eye, EyeOff, GraduationCap
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Password and Confirm Password do not match!");
      return;
    }

    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
        role: "Student",
      });

      navigate("/student");
    } catch (err) {
      setError(err.message || "Registration failed!");
    }
  };

  return (
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cover bg-center px-4 py-10"
      style={{ backgroundImage: "url('/background.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/30 bg-white/10 p-8 shadow-2xl backdrop-blur-2xl sm:p-10">

        {/* Logo */}
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-xl">
            <GraduationCap size={35} className="text-white" />
          </div>

          <h1 className="text-4xl font-bold text-white">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-white/70">
            Create your account and start learning
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-white">
              Full Name
            </label>

            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70" />

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-white/30 bg-white/10 py-3.5 pl-12 pr-4 text-white outline-none placeholder:text-white/60 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/30"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-white">
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70" />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-white/30 bg-white/10 py-3.5 pl-12 pr-4 text-white outline-none placeholder:text-white/60 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/30"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-white">
              Password
            </label>

            <div className="relative">
              <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-white/30 bg-white/10 py-3.5 pl-12 pr-12 text-white outline-none placeholder:text-white/60 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/30"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-white">
              Confirm Password
            </label>

            <div className="relative">
              <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70" />

              <input
                type={showConfirm ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm your password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-white/30 bg-white/10 py-3.5 pl-12 pr-12 text-white outline-none placeholder:text-white/60 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/30"
              />

              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80"
              >
                {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-500/20 p-3 text-sm text-red-100">
              {error}
            </p>
          )}

          {/* Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-500 py-3.5 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-pink-500/40"
          >
            Create Account
          </button>

        </form>

        <div className="my-7 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/30" />
          <span className="text-xs text-white/60">OR</span>
          <div className="h-px flex-1 bg-white/30" />
        </div>

        <p className="text-center text-sm text-white/80">
          Already have an account?
          <Link to="/login" className="ml-2 font-bold text-pink-300 hover:text-white">
            Login Now
          </Link>
        </p>

      </div>
    </div>
  );
}
