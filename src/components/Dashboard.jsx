import React from "react";
import PolicyCard from "./PolicyCard";
import PlanComparison from "./PlanComparison";
import DocumentUpload from "./DocumentUpload";
import ChatBot from "./ChatBot";
import AiRecommendation from "./AiRecommendation";
import plans from "../data/plans";

export default function Dashboard({ user }) {
  return (
    <div className="space-y-4">
      <h2>Welcome, {user.name}</h2>

      <AiRecommendation />

      <h3>Your Policies</h3>
      <div className="grid grid-2">
        {plans.map(plan => <PolicyCard key={plan.id} plan={plan} />)}
      </div>

      <PlanComparison plans={plans} />

      <DocumentUpload />

      <ChatBot />
    </div>
  );
}
