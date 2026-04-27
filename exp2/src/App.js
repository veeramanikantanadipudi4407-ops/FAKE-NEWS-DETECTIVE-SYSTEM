import React, { useState } from "react";

function App() {
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [loanTerm, setLoanTerm] = useState("");
  const [result, setResult] = useState(null);

  const calculateMortgage = () => {
    const P = parseFloat(loanAmount);
    const annualRate = parseFloat(interestRate);
    const years = parseFloat(loanTerm);

    if (!P || !annualRate || !years) {
      alert("Please enter valid inputs");
      return;
    }

    const r = annualRate / 100 / 12;
    const n = years * 12;

    const monthlyPayment =
      (P * r * Math.pow(1 + r, n)) /
      (Math.pow(1 + r, n) - 1);

    const totalPayment = monthlyPayment * n;
    const totalInterest = totalPayment - P;

    setResult({
      monthlyPayment: monthlyPayment.toFixed(2),
      totalPayment: totalPayment.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
    });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Mortgage Calculator</h1>

      <input
        type="number"
        placeholder="Loan Amount"
        value={loanAmount}
        onChange={(e) => setLoanAmount(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Interest Rate (%)"
        value={interestRate}
        onChange={(e) => setInterestRate(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Loan Term (years)"
        value={loanTerm}
        onChange={(e) => setLoanTerm(e.target.value)}
      />
      <br /><br />

      <button onClick={calculateMortgage}>Calculate</button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>Monthly Payment: ₹{result.monthlyPayment}</h3>
          <h3>Total Payment: ₹{result.totalPayment}</h3>
          <h3>Total Interest: ₹{result.totalInterest}</h3>
        </div>
      )}
    </div>
  );
}

export default App;