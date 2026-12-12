
import { useLocation, Link } from "react-router-dom";
import { Sprout, ArrowLeft, FlaskConical } from "lucide-react";

export default function CropResult() {
  const { state } = useLocation();

  return (
    <main className="result-page">
      <section className="result-card">
        <div className="result-status"><Sprout size={27} /></div>
        <span className="result-kicker">ANALYSIS COMPLETE</span>
        <h1>Crop Recommendation</h1>

        {state ? (
          <>
            <p className="result-subtitle">Your soil details were submitted successfully. Your parameters are ready for crop matching.</p>
            <div className="parameter-grid">
              {Object.entries(state).map(([key, value]) => (
                <div className="parameter-item" key={key}>
                  <span>{key === "ph" ? "pH" : key}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
            <div className="result-notice">
              <FlaskConical size={20} />
              <div><strong>Recommendation service ready</strong><p>Connect the backend model to display the predicted crop and confidence score.</p></div>
            </div>
          </>
        ) : (
          <p className="result-subtitle">Please submit your soil details first.</p>
        )}

        <Link className="result-back" to="/soil-form">
          <ArrowLeft size={18} /> Back to Soil Form
        </Link>
      </section>
    </main>
  );
}
