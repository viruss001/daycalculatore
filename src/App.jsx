import React, { useState } from "react";
import { addDays, format } from "date-fns";

export default function App() {
  const [startDate, setStartDate] = useState("");
  const [daysToAdd, setDaysToAdd] = useState("");
  const [result, setResult] = useState("");

  const handleCalculate = () => {
    const baseDate = startDate ? new Date(startDate) : new Date();
    const days = parseInt(daysToAdd) || 0;
    const newDate = addDays(baseDate, days);
    setResult(format(newDate, "PPP"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-blue-100 to-purple-100 p-6">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md space-y-6">
        <h1 className="text-3xl font-bold text-center text-indigo-700">
          📅 Date Calculator
        </h1>
        <p className="text-gray-600 text-center">
          Select a date and enter how many days to add.
        </p>

        <div className="space-y-4">
          {/* Start Date */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Start Date
            </label>
            <input
              type="date"
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <p className="text-sm text-gray-500 mt-1">
              Leave empty to use today’s date.
            </p>
          </div>

          {/* Days to Add */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Days to Add
            </label>
            <input
              type="number"
              min="0"
              placeholder="Enter number of days (e.g., 10)"
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
              value={daysToAdd}
              onChange={(e) => setDaysToAdd(e.target.value)}
            />
          </div>

          {/* Button */}
          <button
            onClick={handleCalculate}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-xl transition"
          >
            Calculate
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="mt-6 bg-indigo-50 p-4 rounded-xl text-center text-indigo-700">
            <p className="text-lg font-medium">
              📆 Resulting Date:{" "}
              <span className="font-semibold text-indigo-800">{result}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
 