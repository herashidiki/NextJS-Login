"use client";

import { useState } from "react";
import './globals.css';

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
  };

  return (
    <div className="root">
      {/* Lightweight background */}
      <div className="bg">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="orb orb3" />
        <div className="grid" />
      </div>

      <div className="layout">
        {/* Left panel */}
        <aside className="aside">
          <div className="asideInner">
            <div className="logo">
              <span className="logoMark">◆</span>
              <span className="logoText">PEARL</span>
            </div>

            <div className="taglineBlock">
              <p className="taglineEyebrow">Welcome back</p>
              <h1 className="tagline">
                Pearl Thoughts,
                <br />
                <em>Member Access.</em>
              </h1>
              <p className="taglineSub">
                Login to access your workspace and pick up right where you left off.
              </p>
            </div>

            <div className="testimonial">
              <blockquote className="quote">
                "This platform transformed the way our entire team collaborates.
                It's indispensable."
              </blockquote>
              <div className="author">
                <div className="avatar">SK</div>
                <div>
                  <p className="authorName">Sarah Kim</p>
                  <p className="authorRole">CTO, Meridian Labs</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Right panel */}
        <main className="main">
          <div className="card">
            <div className="cardHeader">
              <h2 className="cardTitle">Login</h2>
              <p className="cardSub">
                Don't have an account?{" "}
                <a href="#" className="link">
                  Create one
                </a>
              </p>
            </div>

            {/* Social login */}
            <div className="socialRow">
              <button className="socialBtn" type="button">
                <span>Google</span>
              </button>
              <button
                className="socialBtn"
                type="button"
                onClick={() =>
                  window.open("https://github.com/herashidiki", "_blank")
                }
              >
                <span>GitHub</span>
              </button>
            </div>

            <div className="divider">
              <span>or continue with email</span>
            </div>

            <form onSubmit={handleSubmit} className="form">
              <div className="field">
                <label className="label" htmlFor="email">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="field">
                <label className="label" htmlFor="password">
                  Password
                </label>
                <div className="passwordWrapper">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input"
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    className="eyeBtn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="options">
                <label className="checkLabel">
                  <input type="checkbox" className="checkbox" />
                  <span className="checkText">Remember me</span>
                </label>
                <a href="#" className="link">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                className={`submitBtn ${loading ? "submitLoading" : ""}`}
                disabled={loading}
              >
                {loading ? "Loading..." : "Login"}
              </button>
            </form>

            <p className="terms">
              By signing in, you agree to our{" "}
              <a href="#" className="link">
                Terms
              </a>{" "}
              and{" "}
              <a href="#" className="link">
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
