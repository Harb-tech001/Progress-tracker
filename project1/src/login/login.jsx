import React, { useState } from "react";

const Login = ({ onSwitchToSignup, onLoginSuccess }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter both username and password.");
      return;
    }

    const normalizedUsername = username.trim();
    const storedUsers = JSON.parse(
      localStorage.getItem("registered-users") || "[]",
    );
    const userExists = storedUsers.find(
      (user) =>
        user.username === normalizedUsername && user.password === password,
    );
    const isAdminLogin =
      normalizedUsername === "admin" && password === "password123";

    if (userExists || isAdminLogin) {
      setTimeout(() => {
        onLoginSuccess?.(normalizedUsername);
      }, 500);
    } else {
      setError("Invalid username or password. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-slate-100">
      <div className="w-full max-w-md rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_25px_50px_rgba(15,23,42,0.08)]">
        <h2 className="mb-6 text-center text-2xl font-semibold text-slate-900">
          Sign in to your account
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-5">
          <div className="grid gap-2 text-left">
            <label
              htmlFor="username"
              className="text-sm font-medium text-slate-700"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="admin"
              autoComplete="username"
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            />
          </div>

          <div className="grid gap-2 text-left">
            <label
              htmlFor="password"
              className="text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 pr-12 text-base text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-3 flex items-center text-slate-500 transition hover:text-slate-700"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-5.92 0-10.93-4.16-11.99-9.5a1 1 0 0 1 0-.84C1.07 8.16 6.08 4 12 4c2.21 0 4.26.72 5.94 1.94" />
                    <path d="M1 1l22 22" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {error && <p className="text-sm text-rose-600">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-2xl bg-sky-600 px-4 py-3 text-base font-semibold text-white transition hover:bg-sky-700"
          >
            Login
          </button>
        </form>

        {onSwitchToSignup && (
          <div className="mt-6 text-center text-sm text-slate-600">
            <span>Don't have an account?</span>
            <button
              type="button"
              onClick={onSwitchToSignup}
              className="ml-2 font-semibold text-sky-600 hover:text-sky-700"
            >
              Sign up
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
