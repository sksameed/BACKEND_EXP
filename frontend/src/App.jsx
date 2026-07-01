import { useState } from "react";

function App() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState("");

  const addNumbers = async () => {
    const response = await fetch("/add", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    a,
    b,
  }),
  });

    const data = await response.json();
    setResult(data.result);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">

      <div className="w-96 bg-white rounded-xl shadow-xl p-8">

        <h1 className="text-3xl font-bold text-center mb-8">
          Calculator
        </h1>

        <input
          type="number"
          placeholder="Enter A"
          value={a}
          onChange={(e) => setA(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="number"
          placeholder="Enter B"
          value={b}
          onChange={(e) => setB(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={addNumbers}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Add
        </button>

        <h2 className="text-center text-2xl font-semibold mt-6">
          Result: {result}
        </h2>

      </div>

    </div>
  );
}

export default App;