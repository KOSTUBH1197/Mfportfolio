// src/pages/UploadPage.jsx

import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useDropzone } from "react-dropzone";
import { uploadStatement, analysePortfolio } from "../api/portfolio";
import UploadBox from "../components/UploadBox";

export default function UploadPage() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onDrop = useCallback((accepted, rejected) => {
    setError("");
    if (rejected.length > 0) {
      setError("Only PDF files are accepted.");
      return;
    }
    setFile(accepted[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
  });

  const handleAnalyse = async () => {
    if (!file) {
      setError("Please upload your mutual fund statement first.");
      return;
    }

    try {
      setLoading(true);
      const { uploadId } = await uploadStatement(file);
      const { jobId } = await analysePortfolio(uploadId);
      navigate("/loading", { state: { jobId } });
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">
          MF Portfolio X-Ray
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Upload your mutual fund statement and know exactly what to fix.
        </p>
      </div>

      {/* Upload Box */}
      <div className="w-full max-w-md">
        <UploadBox 
          file={file} 
          isDragActive={isDragActive} 
          getRootProps={getRootProps} 
          getInputProps={getInputProps} 
        />

        {/* Error */}
        {error && (
          <p className="mt-3 text-xs text-red-500 text-center">{error}</p>
        )}

        {/* CTA */}
        <button
          onClick={handleAnalyse}
          disabled={loading || !file}
          className={`
            mt-5 w-full py-3 rounded-lg text-sm font-medium
            transition-colors duration-150
            ${file && !loading
              ? "bg-gray-900 text-white hover:bg-gray-700"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }
          `}
        >
          {loading ? "Starting analysis..." : "Analyse My Portfolio"}
        </button>

        {/* Footer note */}
        <p className="mt-4 text-center text-xs text-gray-300">
          Your data is never stored or shared.
        </p>
      </div>
    </div>
  );
}