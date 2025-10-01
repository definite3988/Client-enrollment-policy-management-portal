export default function PolicyCard({ plan }) {
  return (
    <div className="card">
      <h4>{plan.name}</h4>
      <p>Premium: ${plan.premium}/month</p>
      <p>Coverage: {plan.coverage}</p>
      <button className="success">Manage</button>
    </div>
  );
}
