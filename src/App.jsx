import React, { useState } from "react";
import SignupForm from "./components/SignupForm";
import Dashboard from "./components/Dashboard";
import './App.css';

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <div>
      <header>Health Insurance Portal</header>
      <div className="container">
        {!user ? (
          <SignupForm onSignUp={setUser} />
        ) : (
          <Dashboard user={user} />
        )}
      </div>
    </div>
  );
}
