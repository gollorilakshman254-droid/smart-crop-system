import { Link } from "react-router-dom";
import { Sprout, User, Mail, LockKeyhole, ArrowRight } from "lucide-react";

export default function Register() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-heading">
          <span className="auth-icon"><Sprout /></span>
          <div>
            <span className="auth-kicker">Join SmartCrop</span>
            <h1>Create your account</h1>
          </div>
        </div>
        <form className="auth-form">
          <label>Full name
            <div className="auth-input"><User size={18} /><input type="text" placeholder="Enter your name" /></div>
          </label>
          <label>Email address
            <div className="auth-input"><Mail size={18} /><input type="email" placeholder="you@example.com" /></div>
          </label>
          <label>Password
            <div className="auth-input"><LockKeyhole size={18} /><input type="password" placeholder="Create a password" /></div>
          </label>
          <button type="submit" className="auth-submit">Create account <ArrowRight size={18} /></button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p>
      </section>
    </main>
  );
}
