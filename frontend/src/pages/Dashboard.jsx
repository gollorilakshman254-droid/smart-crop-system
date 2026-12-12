import { Link } from "react-router-dom";
import { Sprout, FlaskConical, CloudSun, TrendingUp, ArrowRight } from "lucide-react";

export default function Dashboard() {
  const cards = [
    { icon: FlaskConical, value: "7", label: "Soil parameters", color: "green" },
    { icon: CloudSun, value: "25°C", label: "Sample temperature", color: "yellow" },
    { icon: TrendingUp, value: "Active", label: "Recommendation status", color: "blue" },
  ];

  return (
    <main className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <span className="dashboard-kicker"><Sprout size={15} /> FARM OVERVIEW</span>
          <h1>Welcome to SmartCrop</h1>
          <p>Review your farm details and start a new soil analysis.</p>
        </div>
        <Link to="/soil-form" className="auth-submit">New analysis <ArrowRight size={18} /></Link>
      </div>
      <div className="dashboard-grid">
        {cards.map(({ icon: Icon, value, label, color }) => (
          <article className="metric-card" key={label}>
            <span className={`metric-icon ${color}`}><Icon /></span>
            <div><strong>{value}</strong><p>{label}</p></div>
          </article>
        ))}
      </div>
      <section className="dashboard-panel">
        <div className="dashboard-panel-heading">
          <div><h2>Crop Analysis</h2><p>Your most recent soil recommendations</p></div>
          <Link to="/soil-form">Start analysis <ArrowRight size={16} /></Link>
        </div>
        <div className="empty-state">
          <span><Sprout /></span>
          <h3>No recommendations yet</h3>
          <p>Add soil and climate details to discover suitable crops.</p>
          <Link to="/soil-form" className="primary-btn">Analyze my soil</Link>
        </div>
      </section>
    </main>
  );
}
