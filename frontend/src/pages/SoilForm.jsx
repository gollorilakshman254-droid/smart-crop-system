
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sprout,
  FlaskConical,
  Thermometer,
  Droplets,
  CloudRain,
  ArrowRight,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import "./SoilForm.css";
export default function SoilForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: "",
  });

  const [error, setError] = useState("");

  const fields = [
    { name: "nitrogen", label: "Nitrogen (N)", unit: "kg/ha", icon: FlaskConical, placeholder: "e.g. 90" },
    { name: "phosphorus", label: "Phosphorus (P)", unit: "kg/ha", icon: FlaskConical, placeholder: "e.g. 42" },
    { name: "potassium", label: "Potassium (K)", unit: "kg/ha", icon: FlaskConical, placeholder: "e.g. 43" },
    { name: "temperature", label: "Temperature", unit: "°C", icon: Thermometer, placeholder: "e.g. 25" },
    { name: "humidity", label: "Humidity", unit: "%", icon: Droplets, placeholder: "e.g. 80" },
    { name: "ph", label: "Soil pH", unit: "pH", icon: FlaskConical, placeholder: "e.g. 6.5" },
    { name: "rainfall", label: "Rainfall", unit: "mm", icon: CloudRain, placeholder: "e.g. 200" },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    for (const field of fields) {
      const value = Number(formData[field.name]);

      if (formData[field.name] === "" || !Number.isFinite(value) || value < 0) {
        setError(`Please enter a valid ${field.label}.`);
        return;
      }
    }

    if (Number(formData.ph) > 14) {
      setError("Soil pH must be between 0 and 14.");
      return;
    }

    if (Number(formData.humidity) > 100) {
      setError("Humidity must be between 0 and 100.");
      return;
    }

    const numericData = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [key, Number(value)])
    );

    navigate("/crop-result", { state: numericData });
  };

  const handleReset = () => {
    setFormData({
      nitrogen: "",
      phosphorus: "",
      potassium: "",
      temperature: "",
      humidity: "",
      ph: "",
      rainfall: "",
    });
    setError("");
  };

  return (
    <main className="soil-page">
      <section className="soil-header">
        <span className="soil-tag">
          <Sprout size={17} /> SMART AGRICULTURE
        </span>
        <h1>Discover the Best Crop for Your Soil</h1>
        <p>
          Enter your soil and environmental details to get started
          with crop recommendations.
        </p>
      </section>

      <section className="soil-card">
        <div className="soil-card-heading">
          <div className="soil-heading-icon">
            <FlaskConical size={25} />
          </div>
          <div>
            <h2>Soil & Climate Details</h2>
            <p>Fill in all seven parameters below</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="soil-grid">
            {fields.map((field) => {
              const Icon = field.icon;

              return (
                <div className="soil-field" key={field.name}>
                  <label htmlFor={field.name}>
                    {field.label}
                  </label>

                  <div className="soil-input-wrap">
                    <Icon size={19} />
                    <input
                      id={field.name}
                      type="number"
                      name={field.name}
                      placeholder={field.placeholder}
                      value={formData[field.name]}
                      onChange={handleChange}
                      min="0"
                      step="any"
                      required
                    />
                    <span>{field.unit}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {error && <p className="soil-error">{error}</p>}

          <div className="soil-actions">
            <button
              type="button"
              className="soil-reset"
              onClick={handleReset}
            >
              <RotateCcw size={17} /> Reset
            </button>

            <button type="submit" className="soil-submit">
              Get Crop Recommendation
              <ArrowRight size={18} />
            </button>
          </div>
        </form>

        <p className="soil-note">
          <ShieldCheckFallback />
          Your entered values will be used for crop recommendation.
        </p>
      </section>
    </main>
  );
}

function ShieldCheckFallback() {
  return <Sprout size={17} />;
}
