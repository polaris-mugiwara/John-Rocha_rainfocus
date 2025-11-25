import "../styles/cards.scss";

export default function StepCard({ icon, title, desc }) {
  return (
    <div className="step-card card">
      <div className="card-header">
        <img src={icon} className="card-icon" alt="" />
        <h4>{title}</h4>
      </div>

      <p>{desc}</p>
    </div>
  );
}
