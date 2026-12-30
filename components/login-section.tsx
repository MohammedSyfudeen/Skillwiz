"use client";

import Image from "next/image";
import { useState } from "react";
import { Eye, EyeOff, CheckCircle2 } from "lucide-react";

type AuthMode = "signin" | "signup";

export default function LoginSection() {
  const [mode, setMode] = useState<AuthMode>("signin");
  const [role, setRole] = useState<"candidate" | "employer">("candidate");
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState("");

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError("");
    setSubmittedMessage("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmittedMessage("");

    if (mode === "signup") {
      if (!fullName.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
      setSubmittedMessage(
        `Welcome, ${fullName.trim()}! Your ${role} account request has been received.`
      );
      return;
    }

    setSubmittedMessage(`Signed in successfully as ${email}.`);
  };

  return (
    <section id="login" className="py-12 md:py-14 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          {/* Left side - Clean light illustration */}
          <div className="w-full md:w-1/2 relative bg-[#f3f8ff] min-h-[300px] sm:min-h-[360px] md:min-h-[540px]">
            <Image
              src="/images/homepage/login-light-illustration.jpg"
              alt="Professional completing a verified online skill assessment"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-bottom"
              priority
            />
          </div>

          {/* Right side - Sign In / Sign Up Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 sm:p-10 flex items-center">
            <div className="w-full">
              {/* Mode Toggle Tabs */}
              <div className="flex bg-[#00316d] p-1 rounded-lg mb-6">
                <button
                  type="button"
                  onClick={() => switchMode("signin")}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                    mode === "signin"
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-blue-100 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("signup")}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                    mode === "signup"
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-blue-100 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <h2 className="text-2xl font-bold text-white mb-1">
                {mode === "signin"
                  ? "Sign in to SkillKwiz"
                  : "Create your SkillKwiz account"}
              </h2>
              <p className="text-sm text-blue-100 mb-6">
                {mode === "signin"
                  ? "Access your assessments, reports, and hiring dashboard."
                  : "Get started with verified skill assessments today."}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" && (
                  <>
                    {/* Role Selector */}
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setRole("candidate")}
                        className={`py-2 px-3 rounded-md text-sm font-medium border transition-all ${
                          role === "candidate"
                            ? "bg-[#f6c648] text-[#002868] border-[#f6c648]"
                            : "bg-transparent text-white border-blue-300/60 hover:border-white"
                        }`}
                      >
                        Candidate
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole("employer")}
                        className={`py-2 px-3 rounded-md text-sm font-medium border transition-all ${
                          role === "employer"
                            ? "bg-[#f6c648] text-[#002868] border-[#f6c648]"
                            : "bg-transparent text-white border-blue-300/60 hover:border-white"
                        }`}
                      >
                        Employer
                      </button>
                    </div>

                    <div>
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                        className="w-full bg-gray-100 text-gray-800 placeholder-gray-500 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      />
                    </div>
                  </>
                )}

                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-gray-100 text-gray-800 placeholder-gray-500 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full bg-gray-100 text-gray-800 placeholder-gray-500 p-3 pr-11 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-800"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {mode === "signup" && (
                  <div>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Confirm Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className="w-full bg-gray-100 text-gray-800 placeholder-gray-500 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                    />
                  </div>
                )}

                {mode === "signin" && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center text-white cursor-pointer">
                      <input type="checkbox" className="h-4 w-4 mr-2 rounded" />
                      Remember me
                    </label>
                    <a href="#" className="text-blue-100 hover:text-white hover:underline">
                      Forgot Password?
                    </a>
                  </div>
                )}

                {error && (
                  <p className="text-sm text-[#ffd4dc] bg-[#f73e5d]/20 border border-[#f73e5d]/50 rounded-md px-3 py-2">
                    {error}
                  </p>
                )}

                {submittedMessage && (
                  <p className="flex items-center gap-2 text-sm text-emerald-100 bg-emerald-500/20 border border-emerald-300/40 rounded-md px-3 py-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{submittedMessage}</span>
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-semibold hover:bg-[#e53552] transition-all shadow-md"
                >
                  {mode === "signin" ? "Sign In" : "Create Account"}
                </button>

                <div className="text-center text-white pt-1">
                  <p className="text-xs text-blue-100 mb-3">
                    — Or {mode === "signin" ? "Login" : "Sign Up"} with —
                  </p>
                  <div className="flex justify-center space-x-4">
                    <button
                      type="button"
                      aria-label="Continue with Google"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:scale-105 transition-transform"
                    >
                      <Image
                        src="/images/homepage/google 1.svg"
                        alt="Google"
                        width={20}
                        height={20}
                      />
                    </button>
                    <button
                      type="button"
                      aria-label="Continue with Apple"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:scale-105 transition-transform"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M17.0532 12.5282C17.0699 14.0268 17.6762 15.4512 18.7212 16.4962C18.7678 16.5428 18.7911 16.6077 18.7857 16.6733C18.5987 17.6267 18.2697 18.5467 17.8122 19.3992C17.4222 20.1372 16.5372 21.0792 15.6392 21.0852C14.8042 21.0912 14.5022 20.6142 13.5372 20.6142C12.5722 20.6142 12.2342 21.0672 11.4522 21.0912C10.6042 21.1152 9.63221 20.0702 9.23421 19.3362C8.0022 17.3882 7.0252 13.7852 8.3042 11.3582C8.9342 10.1522 10.1042 9.3882 11.3642 9.3642C12.1762 9.3402 12.9342 9.8702 13.4582 9.8702C13.9822 9.8702 14.9232 9.2342 15.9192 9.3402C16.7372 9.3882 17.4702 9.7782 17.9822 10.4022C17.9941 10.4156 18.0026 10.4319 18.0069 10.4496C18.0112 10.4673 18.0111 10.4857 18.0067 10.5033C17.7647 11.1953 17.0622 12.0073 17.0532 12.5282Z"
                          fill="black"
                        />
                        <path
                          d="M15.0002 8.0002C15.0002 7.0722 14.6372 6.1802 14.0002 5.5372C13.3692 4.9002 12.4862 4.5312 11.5702 4.5002C11.5522 4.5002 11.5342 4.5092 11.5222 4.5212C11.5102 4.5332 11.5042 4.5512 11.5042 4.5692V4.5692C11.5042 5.4872 11.8672 6.3792 12.5042 7.0222C13.1352 7.6592 14.0182 8.0282 14.9342 8.0592C14.9522 8.0592 14.9702 8.0502 14.9822 8.0382C14.9942 8.0262 15.0002 8.0082 15.0002 7.9902V8.0002Z"
                          fill="black"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                <p className="text-center text-sm text-blue-100 pt-2">
                  {mode === "signin" ? (
                    <>
                      Don&apos;t have an account?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("signup")}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign Up
                      </button>
                    </>
                  ) : (
                    <>
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("signin")}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign In
                      </button>
                    </>
                  )}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

