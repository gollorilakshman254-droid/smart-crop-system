import { Link } from "react-router-dom";
import { Sprout, Mail, LockKeyhole, ArrowRight } from "lucide-react";

export default function Login() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-heading">
          <span className="auth-icon"><Sprout /></span>
          <div>
            <span className="auth-kicker">Welcome back</span>
            <h1>Login to SmartCrop</h1>
          </div>
        </div>
        <form className="auth-form">
          <label>Email address
            <div className="auth-input"><Mail size={18} /><input type="email" placeholder="you@example.com" /></div>
          </label>
          <label>Password
            <div className="auth-input"><LockKeyhole size={18} /><input type="password" placeholder="Enter your password" /></div>
          </label>
          <div className="auth-options"><label><input type="checkbox" /> Remember me</label><a href="#forgot">Forgot password?</a></div>
          <button type="submit" className="auth-submit">Login <ArrowRight size={18} /></button>
        </form>
        <p className="auth-switch">New to SmartCrop? <Link to="/register">Create an account</Link></p>
      </section>
    </main>
  );
}
