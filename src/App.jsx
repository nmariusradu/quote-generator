import { useState } from "react";

function App() {
  const [customerName, setCustomerName] = useState("");
  const [car, setCar] = useState("");
  const [repairs, setRepairs] = useState("");
  const [laborHours, setLaborHours] = useState("");
  const [partsCost, setPartsCost] = useState("");

  async function generateQuote() {
    const response = await fetch("http://127.0.0.1:8000/generate-quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customer_name: customerName,
        car: car,
        repairs: repairs.split(",").map((r) => r.trim()),
        labor_hours: parseFloat(laborHours),
        parts_cost: parseFloat(partsCost),
      }),
    });

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `quote_${customerName}.pdf`;
    a.click();
  }

  return (
    <div>
      <h1>Repair Quote Generator</h1>
      <input id="name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Customer name" />
      <input id="car" value={car} onChange={(e) => setCar(e.target.value)} placeholder="Vehicle (e.g. 2019 BMW X5)" />
      <input id="repairs" value={repairs} onChange={(e) => setRepairs(e.target.value)} placeholder="Repairs (comma separated)" />
      <input id="labor" value={laborHours} onChange={(e) => setLaborHours(e.target.value)} placeholder="Labor hours" />
      <input id="parts" value={partsCost} onChange={(e) => setPartsCost(e.target.value)} placeholder="Parts cost (€)" />
      <button onClick={generateQuote}>Generate PDF Quote</button>
    </div>
  );
}

export default App;