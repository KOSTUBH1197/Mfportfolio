// src/pages/LoadingPage.jsx

import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { fetchResults } from "../api/portfolio";

const STEPS = [
  { id: 1, label: "Reading your statement..." },
  { id: 2, label: "Calculating returns..." },
  { id: 3, label: "Checking fund overlap..." },
  { id: 4, label: "Analysing expense ratios..." },
  { id: 5, label: "Generating your action plan..." },
];

const STEP_DURATION = 900; // ms per step

export default function LoadingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const jobId = location.state?.jobId || "dummy-job-001";

  const [currentStep, setCurrentStep] = useState(0);
  const [done, setDone] = useState(false);

  // Advance steps visually
  useEffect(() => {
    if (currentStep < STEPS.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, STEP_DURATION);
      return () => clearTimeout(timer);
    } else {
      setDone(true);
    }
  }, [currentStep]);

  // Fetch results once steps finish
  useEffect(() => {
    if (!done) return;

    fetchResults(jobId)
      .then((data) => {
        navigate("/dashboard", { state: { data } });
      })
      .catch(() => {
        navigate("/");
      });
  }, [done, jobId, navigate]);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      
      <div className="w-full max-w-sm">
        {/* Title */}
        <div className="mb-10 text-center">
          <h1 className="text-lg font-semibold text-gray-900">
            Analysing your portfolio
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            This takes a few seconds
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {STEPS.map((step, index) => {
            const isComplete = index < currentStep;
            const isActive = index === currentStep;
            const isPending = index > currentStep;

            return (
              <div key={step.id} className="flex items-center gap-3">
                {/* Indicator */}
                <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
                  {isComplete && (
                    <svg
                      className="w-4 h-4 text-gray-800"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                  {isActive && (
                    <div className="w-3 h-3 rounded-full bg-gray-800 animate-pulse" />
                  )}
                  {isPending && (
                    <div className="w-3 h-3 rounded-full bg-gray-200" />
                  )}
                </div>

                {/* Label */}
                <span
                  className={`text-sm transition-colors duration-300 ${
                    isComplete
                      ? "text-gray-400 line-through"
                      : isActive
                      ? "text-gray-900 font-medium"
                      : "text-gray-300"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="mt-10 h-0.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gray-800 transition-all duration-700 ease-in-out"
            style={{
              width: `${((currentStep + 1) / STEPS.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
