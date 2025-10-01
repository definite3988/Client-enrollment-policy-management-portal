export default function PlanComparison({ plans }) {
  return (
    <div className="card">
      <h3>Compare Plans</h3>
      <div className="grid grid-3">
        {plans.map(plan => (
          <div key={plan.id} className="card">
            <h4>{plan.name}</h4>
            <p>Premium: ${plan.premium}</p>
            <p>Coverage: {plan.coverage}</p>
            <p>Network: {plan.network}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
