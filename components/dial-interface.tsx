"use client";

import { useState } from "react";
import type { AMDStrategy } from "@/lib/twilio";

interface DialResult {
  success: boolean;
  callId?: string;
  twilioCallSid?: string;
  status?: string;
  error?: string;
}

export function DialInterface() {
  const [targetNumber, setTargetNumber] = useState("");
  const [amdStrategy, setAmdStrategy] = useState<AMDStrategy>("twilio_native");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DialResult | null>(null);
  const [currentCallStatus, setCurrentCallStatus] = useState<string | null>(null);

  const strategies: { value: AMDStrategy; label: string; description: string }[] = [
    {
      value: "twilio_native",
      label: "Twilio Native AMD",
      description: "Built-in Twilio answering machine detection",
    },
    {
      value: "jambonz",
      label: "Jambonz AMD",
      description: "SIP-enhanced AMD via Jambonz",
    },
    {
      value: "huggingface",
      label: "Hugging Face Model",
      description: "ML model (wav2vec-vm-finetune) for detection",
    },
    {
      value: "gemini",
      label: "Gemini 2.5 Flash",
      description: "Google Gemini real-time audio analysis",
    },
  ];

  const handleDial = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setCurrentCallStatus("Initiating call...");

    try {
      const response = await fetch("/api/dial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetNumber,
          amdStrategy,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to initiate call");
      }

      setResult(data);
      setCurrentCallStatus("Call initiated - processing AMD...");

      // Poll for call status updates
      if (data.callId) {
        pollCallStatus(data.callId);
      }
    } catch (error: any) {
      setResult({ success: false, error: error.message });
      setCurrentCallStatus(null);
    } finally {
      setLoading(false);
    }
  };

  const pollCallStatus = async (callId: string) => {
    const maxAttempts = 30;
    let attempts = 0;

    const interval = setInterval(async () => {
      attempts++;
      try {
        const response = await fetch(`/api/calls/${callId}`);
        if (response.ok) {
          const call = await response.json();
          setCurrentCallStatus(
            `Status: ${call.callStatus} | AMD: ${call.amdResult || "detecting..."} | Confidence: ${call.amdConfidence ? `${(call.amdConfidence * 100).toFixed(0)}%` : "N/A"}`
          );

          if (call.callStatus === "completed" || call.callStatus === "failed" || attempts >= maxAttempts) {
            clearInterval(interval);
          }
        }
      } catch (error) {
        console.error("Status poll error:", error);
      }
    }, 2000);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 md:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Dial Outbound Call</h2>
      </div>
      
      <form onSubmit={handleDial} className="space-y-4">
        <div>
          <label htmlFor="targetNumber" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Target Number (US Toll-Free: +1XXXXXXXXXX)
          </label>
              <input
                id="targetNumber"
                type="text"
                value={targetNumber}
                onChange={(e) => setTargetNumber(e.target.value)}
                placeholder="+18005551234"
                pattern="^\+1[0-9]{10}$"
                required
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 dark:bg-gray-700 focus:bg-white dark:focus:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 shadow-sm"
              />
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Test numbers: +18007742678 (Costco), +18008066453 (Nike), +18882211161 (PayPal)
          </p>
        </div>

        <div>
          <label htmlFor="amdStrategy" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            AMD Strategy
          </label>
            <select
            id="amdStrategy"
            value={amdStrategy}
            onChange={(e) => setAmdStrategy(e.target.value as AMDStrategy)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 dark:bg-gray-700 focus:bg-white dark:focus:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTUgNy41TDEwIDEyLjVMMTUgNy41IiBzdHJva2U9IiM2QjcyODAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPg==')] dark:bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTUgNy41TDEwIDEyLjVMMTUgNy41IiBzdHJva2U9IiNEOUU5RUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPg==')] bg-no-repeat bg-right pr-10"
          >
            {strategies.map((strategy) => (
              <option key={strategy.value} value={strategy.value}>
                {strategy.label} - {strategy.description}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={loading || !targetNumber}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Dialing...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>Dial Now</span>
            </>
          )}
        </button>
      </form>

      {currentCallStatus && (
        <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800 rounded-lg shadow-sm">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <p className="text-sm font-medium text-blue-800 dark:text-blue-300">{currentCallStatus}</p>
          </div>
        </div>
      )}

      {result && (
        <div className={`mt-4 p-4 rounded-lg shadow-md border ${result.success ? "bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-800" : "bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-900/20 dark:to-rose-900/20 border-red-200 dark:border-red-800"}`}>
          {result.success ? (
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm font-semibold text-green-800 dark:text-green-300">Call initiated successfully!</p>
              </div>
              <div className="pl-7 space-y-1">
                <p className="text-xs text-green-700 dark:text-green-400">
                  <span className="font-medium">Call ID:</span> {result.callId}
                </p>
                <p className="text-xs text-green-700 dark:text-green-400">
                  <span className="font-medium">Twilio SID:</span> {result.twilioCallSid}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              <p className="text-sm font-medium text-red-800 dark:text-red-300">{result.error}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

