// src/api/portfolio.js
// All API calls live here. Swap dummy data for real calls when backend is ready.

import axios from "axios";
import { portfolioData } from "../data/dummyPortfolio";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

const USE_DUMMY = true; // ← Flip to false when backend is ready

// Simulates network delay for realistic loading feel
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Upload the mutual fund statement PDF
 * @param {File} file
 * @returns {Promise<{ uploadId: string }>}
 */
export async function uploadStatement(file) {
  if (USE_DUMMY) {
    await delay(1200);
    return { uploadId: "dummy-upload-001" };
  }

  const formData = new FormData();
  formData.append("file", file);

  const res = await axios.post(`${BASE_URL}/api/upload`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

/**
 * Trigger portfolio analysis
 * @param {string} uploadId
 * @returns {Promise<{ jobId: string }>}
 */
export async function analysePortfolio(uploadId) {
  if (USE_DUMMY) {
    await delay(800);
    return { jobId: "dummy-job-001" };
  }

  const res = await axios.post(`${BASE_URL}/api/analyse`, { uploadId });
  return res.data;
}

/**
 * Fetch analysis results
 * @param {string} jobId
 * @returns {Promise<typeof portfolioData>}
 */
export async function fetchResults(jobId) {
  if (USE_DUMMY) {
    await delay(600);
    return portfolioData;
  }

  const res = await axios.get(`${BASE_URL}/api/results/${jobId}`);
  return res.data;
}